import { Onboarding } from "./features/onboarding.js";
import { Dashboard } from "./features/dashboard.js";
import { Profile } from "./features/profile.js";
import { Stats } from "./features/stats.js";

document.addEventListener("DOMContentLoaded", () => {

    console.log("Fit-Track Started");

    const onboarding =
        new Onboarding();

    let userData =
        onboarding.loadUser();

    /*
    ==========================
    DEMO USER
    ==========================
    */

    if (!userData) {

        userData =
            onboarding.saveUser({

                name: "Gowdhaman",

                age: 24,

                gender: "male",

                height: 175,

                weight: 72,

                goal: "muscleGain",

                activityLevel: "moderate"

            });

        userData.dailyCalories = 1800;

        userData.workoutStreak = 12;

        userData.currentWeight = 72;

        userData.targetWeight = 75;

        userData.todayWorkout = [

            "Push Ups",
            "Squats",
            "Plank"

        ];

        localStorage.setItem(
            "fittrack_user",
            JSON.stringify(userData)
        );

    }

    /*
    ==========================
    DASHBOARD
    ==========================
    */

    const dashboard =
        new Dashboard(userData);

    dashboard.render();

    /*
    ==========================
    PROFILE
    ==========================
    */

    const profile =
        new Profile(userData);

    profile.render();

    /*
    ==========================
    STATS
    ==========================
    */

    const stats =
        new Stats(userData);

    stats.render();

    console.log(
        "Fit-Track Loaded Successfully"
    );

});
