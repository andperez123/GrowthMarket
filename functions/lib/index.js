"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyToCampaign = exports.createCampaign = void 0;
const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();
const db = admin.firestore();
// 3. createCampaign
exports.createCampaign = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError("unauthenticated", "User must be logged in");
    }
    const userId = context.auth.uid;
    const userDoc = await db.collection("users").doc(userId).get();
    const user = userDoc.data();
    if ((user === null || user === void 0 ? void 0 : user.role) !== "brand") {
        throw new functions.https.HttpsError("permission-denied", "Only brands can create campaigns");
    }
    if ((user === null || user === void 0 ? void 0 : user.subscriptionStatus) !== "active") {
        throw new functions.https.HttpsError("permission-denied", "Active subscription required");
    }
    const { title, app_link, platforms, brief, pay_per_video, max_creators } = data;
    const newCampaign = {
        brand_id: userId,
        title,
        app_link,
        platforms,
        brief,
        pay_per_video,
        max_creators,
        status: "open",
        created_at: admin.firestore.FieldValue.serverTimestamp(),
        updated_at: admin.firestore.FieldValue.serverTimestamp(),
    };
    const docRef = await db.collection("campaigns").add(newCampaign);
    return Object.assign({ id: docRef.id }, newCampaign);
});
// 5. applyToCampaign
exports.applyToCampaign = functions.https.onCall(async (data, context) => {
    var _a;
    if (!context.auth) {
        throw new functions.https.HttpsError("unauthenticated", "User must be logged in");
    }
    const userId = context.auth.uid;
    const userDoc = await db.collection("users").doc(userId).get();
    const user = userDoc.data();
    if ((user === null || user === void 0 ? void 0 : user.role) !== "creator") {
        throw new functions.https.HttpsError("permission-denied", "Only creators can apply");
    }
    const { campaign_id, message, sample_video_link } = data;
    const campaignDoc = await db.collection("campaigns").doc(campaign_id).get();
    if (!campaignDoc.exists || ((_a = campaignDoc.data()) === null || _a === void 0 ? void 0 : _a.status) !== "open") {
        throw new functions.https.HttpsError("failed-precondition", "Campaign is not open");
    }
    const application = {
        campaign_id,
        creator_id: userId,
        message,
        sample_video_link,
        status: "pending",
        created_at: admin.firestore.FieldValue.serverTimestamp(),
        updated_at: admin.firestore.FieldValue.serverTimestamp(),
    };
    // Use a composite ID or check for existing application to prevent duplicates
    const existingApp = await db.collection("applications")
        .where("campaign_id", "==", campaign_id)
        .where("creator_id", "==", userId)
        .limit(1)
        .get();
    if (!existingApp.empty) {
        throw new functions.https.HttpsError("already-exists", "Already applied to this campaign");
    }
    const docRef = await db.collection("applications").add(application);
    return Object.assign({ id: docRef.id }, application);
});
// Other functions would follow similar patterns...
//# sourceMappingURL=index.js.map