export class AICoach {

```
constructor(userData) {
    this.user = userData;
}

getBMIAdvice() {

    const bmi = this.user.bmi;

    if (bmi < 18.5) {
        return "You are underweight. Increase calorie intake and focus on strength training.";
    }

    if (bmi >= 18.5 && bmi < 25) {
        return "Your BMI is in the healthy range. Maintain your routine and stay consistent.";
    }

    if (bmi >= 25 && bmi < 30) {
        return "You are overweight. Focus on calorie control and regular cardio.";
    }

    return "Consider consulting a professional and start with low-impact exercises.";
}

getGoalAdvice() {

    const goal = this.user.goal;

    switch(goal) {

        case "weightLoss":
            return "Maintain a calorie deficit and aim for 30 minutes of cardio daily.";

        case "muscleGain":
            return "Increase protein intake and focus on progressive overload.";

        case "maintenance":
            return "Maintain your current calorie intake and balanced workouts.";

        default:
            return "Keep tracking your fitness journey.";
    }
}

getStreakAdvice() {

    const streak = this.user.workoutStreak || 0;

    if(streak >= 30){
        return "Amazing! Your consistency is building long-term habits.";
    }

    if(streak >= 7){
        return "Great work! Keep pushing towards your next milestone.";
    }

    return "Start small and stay consistent every day.";
}

getDailyMotivation() {

    const messages = [

        "Small progress is still progress.",
        "Every workout brings you closer to your goal.",
        "Consistency beats motivation.",
        "You are stronger than yesterday.",
        "Discipline creates results."

    ];

    const random =
        Math.floor(Math.random() * messages.length);

    return messages[random];
}

generateReport() {

    return {

        bmiAdvice: this.getBMIAdvice(),

        goalAdvice: this.getGoalAdvice(),

        streakAdvice: this.getStreakAdvice(),

        motivation: this.getDailyMotivation()

    };
}
```

}
