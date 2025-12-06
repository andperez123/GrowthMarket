import { NextRequest, NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebase-admin"; // Need to create this

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const session = searchParams.get("session");
    const productId = searchParams.get("product_id");

    if (!session) {
        return NextResponse.json({ error: "Missing session" }, { status: 400 });
    }

    const WHOP_API_KEY = process.env.WHOP_API_KEY;
    const BRAND_PRODUCT_ID = process.env.AMPLIFY_BRAND_PRODUCT_ID;
    const CREATOR_PRODUCT_ID = process.env.AMPLIFY_CREATOR_PRODUCT_ID;

    if (!WHOP_API_KEY) {
        return NextResponse.json({ error: "Server misconfigured" }, { status: 500 });
    }

    try {
        // 1. Call Whop API to validate session
        const whopResponse = await fetch(`https://api.whop.com/api/v2/memberships/validate_session?session_id=${session}`, {
            headers: {
                Authorization: `Bearer ${WHOP_API_KEY}`,
            },
        });

        if (!whopResponse.ok) {
            return NextResponse.json({ hasAccess: false, error: "Invalid session" }, { status: 401 });
        }

        const whopData = await whopResponse.json();
        // Note: Actual Whop API response structure needs verification. 
        // Assuming it returns user info and entitlements/products.
        // For this implementation, we'll assume we get a user ID and list of owned product IDs.

        // Mocking the structure based on typical OAuth/Session flows if exact docs aren't here.
        // Spec says: Extract whopUserId, list of product IDs.

        const whopUserId = whopData.user_id || whopData.id; // Adjust based on actual API
        const ownedProductIds: string[] = whopData.product_ids || []; // Adjust based on actual API

        // 2. Determine Role
        let role: "brand" | "creator" | null = null;
        if (ownedProductIds.includes(BRAND_PRODUCT_ID || "")) {
            role = "brand";
        } else if (ownedProductIds.includes(CREATOR_PRODUCT_ID || "")) {
            role = "creator";
        }

        if (!role) {
            return NextResponse.json({ hasAccess: false });
        }

        // 3. Sync with Firestore & Mint Token
        // We need firebase-admin for this.

        // Create or update user in Firestore
        const userRef = adminDb.collection("users").doc(whopUserId);
        await userRef.set({
            whop_user_id: whopUserId,
            role,
            email: whopData.email,
            name: whopData.username || "Whop User",
            subscriptionStatus: "active", // Inferred from product ownership
            updated_at: new Date(),
        }, { merge: true });

        // Mint Custom Token with claims
        const firebaseToken = await adminAuth.createCustomToken(whopUserId, { role });

        return NextResponse.json({
            hasAccess: true,
            token: firebaseToken,
            user: {
                id: whopUserId,
                role,
                name: whopData.username || "Whop User",
                email: whopData.email,
            },
        });

    } catch (error) {
        console.error("Whop verification error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
