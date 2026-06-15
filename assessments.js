export class Assessment {

```
constructor(userData) {
    this.user = userData;
}

/*
==========================
BMI
==========================
*/

calculateBMI() {

    const height =
        this.user.height / 100;

    const bmi =
        this.user.weight /
        (height * height);

    return bmi.toFixed(1);
}

getBMICategory() {

    const bmi =
        parseFloat(this.calculateBMI());

    if (bmi < 18.5)
        return "Underweight";

    if (bmi < 25)
        return "Healthy";

    if (bmi < 30)
        return "Overweight";

    return "Obese";
}

/*
==========================
BODY FAT ESTIMATION
==========================
*/

estimateBodyFat() {

    const bmi =
        parseFloat(this.calculateBMI());

    const age =
        this.user.age;

    const gender =
        this.user.gender;

    let bodyFat;

    if (gender === "male") {

        bodyFat =
            (1.20 * bmi) +
            (0.23 * age) -
            16.2;

    } else {

        bodyFat =
            (1.20 * bmi) +
            (0.23 * age) -
            5.4;
    }

    return bodyFat.toFixed(1);
}

/*
==========================
FITNESS SCORE
==========================
*/

getFitnessScore() {

    let score = 100;

    const bmi =
        parseFloat(this.calculateBMI());

    if (bmi < 18.5 || bmi > 30) {
        score -= 20;
    }

    if (this.user.workoutStreak < 7) {
        score -= 15;
    }

    if (this.user.dailyCalories > this.user.tdee) {
        score -= 10;
    }

    return Math.max(score, 0);
}

/*
==========================
READINESS SCORE
==========================
*/

getReadinessScore() {

    let score = 100;

    const sleep =
        this.user.sleepHours || 7;

    if (sleep < 6) {
        score -= 25;
    }

    if (this.user.workoutStreak > 20) {
        score -= 10;
    }

    return score;
}

/*
==========================
RECOMMENDATIONS
==========================
*/

getRecommendation() {

    const bmi =
        parseFloat(this.calculateBMI());

    if (bmi > 25) {

        return
        "Focus on calorie deficit and cardio.";

    }

    if (bmi < 18.5) {

        return
        "Increase calorie intake and strength training.";

    }

    return
    "Maintain your routine and stay consistent.";
}

/*
==========================
FULL REPORT
==========================
*/

generateReport() {

    return {

        bmi:
            this.calculateBMI(),

        bmiCategory:
            this.getBMICategory(),

        bodyFat:
            this.estimateBodyFat(),

        fitnessScore:
            this.getFitnessScore(),

        readinessScore:
            this.getReadinessScore(),

        recommendation:
            this.getRecommendation()

    };
}
```

}
