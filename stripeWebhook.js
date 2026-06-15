const functions = require("firebase-functions");
const admin = require("firebase-admin");
const stripe = require("stripe")(
process.env.STRIPE_SECRET_KEY
);

const db = admin.firestore();

# /*

# STRIPE WEBHOOK

*/

exports.stripeWebhook =
functions.https.onRequest(async (req, res) => {

const sig = req.headers["stripe-signature"];

let event;

try {

```
event = stripe.webhooks.constructEvent(
  req.rawBody,
  sig,
  process.env.STRIPE_WEBHOOK_SECRET
);
```

} catch (err) {

```
console.error(err);

return res.status(400).send(
  `Webhook Error: ${err.message}`
);
```

}

# /*

# PAYMENT SUCCESS

*/

if (
event.type ===
"checkout.session.completed"
) {

```
const session = event.data.object;

const uid =
  session.metadata.uid;

const plan =
  session.metadata.plan;

await db
  .collection("users")
  .doc(uid)
  .update({

    premium: true,

    subscription: plan,

    premiumActivatedAt:
      admin.firestore.FieldValue.serverTimestamp()

  });

console.log(
  `Premium activated for ${uid}`
);
```

}

# /*

# SUBSCRIPTION CANCELLED

*/

if (
event.type ===
"customer.subscription.deleted"
) {

```
const subscription =
  event.data.object;

const uid =
  subscription.metadata.uid;

await db
  .collection("users")
  .doc(uid)
  .update({

    premium: false,

    subscription: "free"

  });

console.log(
  `Subscription cancelled for ${uid}`
);
```

}

res.status(200).send({
received: true
});

});

