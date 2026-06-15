export class AnalyticsService {

```
constructor(userData = {}) {

    this.user = userData;

}

/*
==========================
BMI ANALYSIS
==========================
*/

getBMIAnalysis() {

    const bmi =
        this.user.bmi || 0;

    if (bmi < 18.5) {

        return "Underweight";

    }

    if (bmi < 25) {

        return "Healthy";

    }

    if (bmi < 30) {

        return "Overweight";

    }

    return "Obese";

}

/*
==========================
CALORIE ANALYSIS
==========================
*/

getCalorieAnalysis() {

    const consumed =
        this.user.dailyCalories || 0;

    const target =
        this.user.tdee || 0;

    return {

        consumed,

        target,

        difference:
            consumed - target

    };

}

/*
==========================
WORKOUT ANALYSIS
==========================
*/

getWorkoutAnalysis() {

    return {

        completedWorkouts:
            this.user.completedWorkouts || 0,

        streak:
            this.user.workoutStreak || 0

    };

}

/*
==========================
PROGRESS ANALYSIS
==========================
*/

getProgressAnalysis() {

    const current =
        this.user.currentWeight || 0;

    const target =
        this.user.targetWeight || 0;

    if (!current || !target) {

        return 0;

    }

    return Math.round(

        (current / target) * 100

    );

}

/*
==========================
FITNESS SCORE
==========================
*/

getFitnessScore() {

    let score = 100;

    if (
        this.user.workoutStreak < 7
    ) {

        score -= 15;

    }

    if (
        this.user.dailyCalories >
        this.user.tdee
    ) {

        score -= 10;

    }

    return Math.max(score, 0);

}

/*
==========================
FULL REPORT
==========================
*/

generateReport() {

    return {

        bmiStatus:
            this.getBMIAnalysis(),

        calorieAnalysis:
            this.getCalorieAnalysis(),

        workoutAnalysis:
            this.getWorkoutAnalysis(),

        progress:
            this.getProgressAnalysis(),

        fitnessScore:
            this.getFitnessScore()

    };

}
```

}
