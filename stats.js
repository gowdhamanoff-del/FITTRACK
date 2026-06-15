export class Stats {

    constructor(userData = {}) {

        this.user = userData;

    }

    /*
    ==========================
    CALCULATE BMI
    ==========================
    */

    getBMI() {

        return this.user.bmi || "--";

    }

    /*
    ==========================
    WORKOUT STREAK
    ==========================
    */

    getWorkoutStreak() {

        return this.user.workoutStreak || 0;

    }

    /*
    ==========================
    CALORIE STATUS
    ==========================
    */

    getCalorieStatus() {

        const consumed =
            this.user.dailyCalories || 0;

        const target =
            this.user.tdee || 0;

        return {

            consumed,

            target,

            remaining:
                Math.max(
                    target - consumed,
                    0
                )

        };

    }

    /*
    ==========================
    GOAL PROGRESS
    ==========================
    */

    getGoalProgress() {

        const current =
            this.user.currentWeight || 0;

        const target =
            this.user.targetWeight || 0;

        if (!current || !target) {

            return 0;

        }

        return Math.min(

            Math.round(
                (current / target) * 100
            ),

            100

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
    GENERATE REPORT
    ==========================
    */

    generateReport() {

        return {

            bmi:
                this.getBMI(),

            streak:
                this.getWorkoutStreak(),

            calories:
                this.getCalorieStatus(),

            progress:
                this.getGoalProgress(),

            fitnessScore:
                this.getFitnessScore()

        };

    }

    /*
    ==========================
    RENDER STATS
    ==========================
    */

    render() {

        const stats =
            document.getElementById(
                "stats"
            );

        if (!stats) return;

        const report =
            this.generateReport();

        stats.innerHTML = `

        <div class="summary-grid">

            <div class="summary-card">

                <h3>BMI</h3>

                <h2>
                    ${report.bmi}
                </h2>

            </div>

            <div class="summary-card">

                <h3>Workout Streak</h3>

                <h2>
                    ${report.streak}
                </h2>

            </div>

            <div class="summary-card">

                <h3>Fitness Score</h3>

                <h2>
                    ${report.fitnessScore}
                </h2>

            </div>

            <div class="summary-card">

                <h3>Goal Progress</h3>

                <h2>
                    ${report.progress}%
                </h2>

            </div>

        </div>

        <div class="summary-card">

            <h3>Calories</h3>

            <p>
                Consumed:
                ${report.calories.consumed}
            </p>

            <p>
                Target:
                ${report.calories.target}
            </p>

            <p>
                Remaining:
                ${report.calories.remaining}
            </p>

        </div>

        `;

    }

}
