export class Premium {

    constructor(userData = {}) {

        this.user = userData;

    }

    /*
    ==========================
    CHECK PREMIUM STATUS
    ==========================
    */

    isPremium() {

        return this.user.premium === true;

    }

    /*
    ==========================
    GET CURRENT PLAN
    ==========================
    */

    getPlan() {

        return this.user.subscription || "Free";

    }

    /*
    ==========================
    UPGRADE PLAN
    ==========================
    */

    upgrade(plan) {

        this.user.premium = true;

        this.user.subscription = plan;

        localStorage.setItem(
            "fittrack_user",
            JSON.stringify(this.user)
        );

        return {
            success: true,
            message: `Upgraded to ${plan}`
        };

    }

    /*
    ==========================
    CANCEL PLAN
    ==========================
    */

    cancel() {

        this.user.premium = false;

        this.user.subscription = "Free";

        localStorage.setItem(
            "fittrack_user",
            JSON.stringify(this.user)
        );

        return {
            success: true,
            message: "Subscription Cancelled"
        };

    }

    /*
    ==========================
    PREMIUM FEATURES
    ==========================
    */

    getFeatures() {

        if (!this.isPremium()) {

            return [
                "Basic Workouts",
                "Basic Diet Tracking",
                "Basic Dashboard"
            ];

        }

        return [

            "AI Coach",

            "Advanced Analytics",

            "Cloud Sync",

            "No Ads",

            "Premium Challenges",

            "Advanced Assessments"

        ];

    }

    /*
    ==========================
    PREMIUM REPORT
    ==========================
    */

    generateReport() {

        return {

            premium:
                this.isPremium(),

            plan:
                this.getPlan(),

            features:
                this.getFeatures()

        };

    }

}
