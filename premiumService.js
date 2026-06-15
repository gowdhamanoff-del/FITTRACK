export class PremiumService {

```
constructor(userData = {}) {

    this.user = userData;

    this.plans = {

        free: {
            name: "Free",
            price: 0
        },

        starter: {
            name: "Starter",
            price: 99
        },

        pro: {
            name: "Pro",
            price: 149
        },

        lifetime: {
            name: "Lifetime",
            price: 2999
        }

    };

}

/*
==========================
CHECK PREMIUM
==========================
*/

isPremium() {

    return (
        this.user.subscription === "starter" ||
        this.user.subscription === "pro" ||
        this.user.subscription === "lifetime"
    );

}

/*
==========================
CURRENT PLAN
==========================
*/

getCurrentPlan() {

    return (
        this.user.subscription ||
        "free"
    );

}

/*
==========================
UPGRADE PLAN
==========================
*/

upgrade(plan) {

    if (!this.plans[plan]) {

        return {
            success: false,
            message: "Invalid Plan"
        };

    }

    this.user.subscription =
        plan;

    this.user.premium = true;

    localStorage.setItem(

        "fittrack_user",

        JSON.stringify(
            this.user
        )

    );

    return {

        success: true,

        plan: plan,

        message:
            "Plan Activated"

    };

}

/*
==========================
CANCEL PLAN
==========================
*/

cancelSubscription() {

    this.user.subscription =
        "free";

    this.user.premium = false;

    localStorage.setItem(

        "fittrack_user",

        JSON.stringify(
            this.user
        )

    );

    return {

        success: true,

        message:
            "Subscription Cancelled"

    };

}

/*
==========================
PREMIUM FEATURES
==========================
*/

getPremiumFeatures() {

    if (!this.isPremium()) {

        return [

            "Basic Workouts",

            "Basic Diet Tracking",

            "Basic Dashboard"

        ];

    }

    return [

        "AI Coach",

        "Cloud Sync",

        "Advanced Analytics",

        "Premium Challenges",

        "Advanced Assessments",

        "Ad-Free Experience"

    ];

}

/*
==========================
CHECK FEATURE ACCESS
==========================
*/

hasFeature(featureName) {

    const features =
        this.getPremiumFeatures();

    return features.includes(
        featureName
    );

}

/*
==========================
PLAN DETAILS
==========================
*/

getPlanDetails() {

    return this.plans[
        this.getCurrentPlan()
    ];

}

/*
==========================
GENERATE REPORT
==========================
*/

generateReport() {

    return {

        premium:
            this.isPremium(),

        currentPlan:
            this.getCurrentPlan(),

        planDetails:
            this.getPlanDetails(),

        features:
            this.getPremiumFeatures()

    };

}
```

}
