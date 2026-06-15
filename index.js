const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

const db = admin.firestore();

## /*

## Health Check

*/

exports.healthCheck = functions.https.onRequest(
(req, res) => {
res.status(200).json({
success: true,
message: "Fit-Track API Running"
});
}
);

## /*

## Create User Profile

*/

exports.createUserProfile =
functions.auth.user().onCreate(async (user) => {

const userData = {
uid: user.uid,
email: user.email || "",
displayName: user.displayName || "",
createdAt: admin.firestore.FieldValue.serverTimestamp(),
subscription: "free",
workoutStreak: 0,
dietStreak: 0
};

return db
.collection("users")
.doc(user.uid)
.set(userData);
});

## /*

## Delete User Data

*/

exports.deleteUserProfile =
functions.auth.user().onDelete(async (user) => {

return db
.collection("users")
.doc(user.uid)
.delete();
});

## /*

## Update Subscription

*/

exports.updateSubscription =
functions.https.onCall(async (data, context) => {

if (!context.auth) {
throw new functions.https.HttpsError(
"unauthenticated",
"Login required"
);
}

const uid = context.auth.uid;

await db
.collection("users")
.doc(uid)
.update({
subscription: data.plan
});

return {
success: true,
plan: data.plan
};
});

## /*

## Get Dashboard Data

*/

exports.getDashboardData =
functions.https.onCall(async (data, context) => {

if (!context.auth) {
throw new functions.https.HttpsError(
"unauthenticated",
"Login required"
);
}

const uid = context.auth.uid;

const userDoc = await db
.collection("users")
.doc(uid)
.get();

return userDoc.data();
});
