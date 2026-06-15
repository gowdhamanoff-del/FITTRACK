export class Subscription {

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
    GET CURRENT PLAN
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
    GET PLAN DETAILS
    ==========================
    */

    getPlanDetails() {

        return this.plans[
            this.getCurrentPlan()
        ];

    }

    /*
    ==========================
    SUBSCRIBE
    ==========================
    */

    subscribe(plan) {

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

            message:
                `Subscribed to ${plan}`

        };

    }

    /*
    ==========================
    CANCEL SUBSCRIPTION
    ==========================
    */

    cancel() {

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
    CHECK PREMIUM
    ==========================
    */

    isPremium() {

        return this.user.premium === true;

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
                this.getPlanDetails()

        };

    }

}