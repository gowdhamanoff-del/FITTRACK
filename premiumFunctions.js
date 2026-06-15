const functions = require("firebase-functions");
const admin = require("firebase-admin");

const db = admin.firestore();

# /*

# UPGRADE TO PREMIUM

*/

exports.upgradeToPremium =
functions.https.onCall(async (data, context) => {

if (!context.auth) {
throw new functions.https.HttpsError(
"unauthenticated",
"User must be logged in"
);
}

const uid = context.auth.uid;
const selectedPlan = data.plan;

await db
.collection("users")
.doc(uid)
.update({
subscription: selectedPlan,
premium: true,
premiumActivatedAt:
admin.firestore.FieldValue.serverTimestamp()
});

return {
success: true,
message: "Premium Activated"
};
});

# /*

# CHECK PREMIUM STATUS

*/

exports.checkPremiumStatus =
functions.https.onCall(async (data, context) => {

if (!context.auth) {
throw new functions.https.HttpsError(
"unauthenticated",
"Login Required"
);
}

const uid = context.auth.uid;

const doc = await db
.collection("users")
.doc(uid)
.get();

const user = doc.data();

return {
premium: user.premium || false,
plan: user.subscription || "free"
};
});

# /*

# CANCEL SUBSCRIPTION

*/

exports.cancelPremium =
functions.https.onCall(async (data, context) => {

if (!context.auth) {
throw new functions.https.HttpsError(
"unauthenticated",
"Login Required"
);
}

const uid = context.auth.uid;

await db
.collection("users")
.doc(uid)
.update({
premium: false,
subscription: "free"
});

return {
success: true,
message: "Subscription Cancelled"
};
});

# /*

# UNLOCK PREMIUM FEATURE

*/

exports.verifyPremiumFeature =
functions.https.onCall(async (data, context) => {

if (!context.auth) {
throw new functions.https.HttpsError(
"unauthenticated",
"Login Required"
);
}

const uid = context.auth.uid;

const doc = await db
.collection("users")
.doc(uid)
.get();

const user = doc.data();

if (!user.premium) {
return {
allowed: false,
message: "Premium Required"
};
}

return {
allowed: true
};
});

# /*

# GET PREMIUM ANALYTICS

*/

exports.getPremiumAnalytics =
functions.https.onCall(async (data, context) => {

if (!context.auth) {
throw new functions.https.HttpsError(
"unauthenticated",
"Login Required"
);
}

const usersSnapshot =
await db.collection("users").get();

let premiumUsers = 0;

usersSnapshot.forEach(doc => {

```
const user = doc.data();

if (user.premium) {
  premiumUsers++;
}
```

});

return {
totalUsers: usersSnapshot.size,
premiumUsers: premiumUsers
};
});
