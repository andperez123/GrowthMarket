import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { CallableContext } from "firebase-functions/v1/https";

admin.initializeApp();
const db = admin.firestore();

// 1. onUserLogin - REMOVED (Handled by /api/whop/verify)

interface CreateCampaignData {
    title: string;
    app_link: string;
    platforms: string[];
    brief: string;
    pay_per_video: number;
    max_creators: number;
}

// 3. createCampaign
export const createCampaign = functions.https.onCall(async (data: CreateCampaignData, context: CallableContext) => {
    if (!context.auth) {
        throw new functions.https.HttpsError("unauthenticated", "User must be logged in");
    }

    const userId = context.auth.uid;
    const userDoc = await db.collection("users").doc(userId).get();
    const user = userDoc.data();

    if (user?.role !== "brand") {
        throw new functions.https.HttpsError("permission-denied", "Only brands can create campaigns");
    }

    if (user?.subscriptionStatus !== "active") {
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
    return { id: docRef.id, ...newCampaign };
});

interface ApplyToCampaignData {
    campaign_id: string;
    message: string;
    sample_video_link: string;
}

// 5. applyToCampaign
export const applyToCampaign = functions.https.onCall(async (data: ApplyToCampaignData, context: CallableContext) => {
    if (!context.auth) {
        throw new functions.https.HttpsError("unauthenticated", "User must be logged in");
    }

    const userId = context.auth.uid;
    const userDoc = await db.collection("users").doc(userId).get();
    const user = userDoc.data();

    if (user?.role !== "creator") {
        throw new functions.https.HttpsError("permission-denied", "Only creators can apply");
    }

    const { campaign_id, message, sample_video_link } = data;
    const campaignDoc = await db.collection("campaigns").doc(campaign_id).get();

    if (!campaignDoc.exists || campaignDoc.data()?.status !== "open") {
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
    return { id: docRef.id, ...application };
});

// Other functions would follow similar patterns...
