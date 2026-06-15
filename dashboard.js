export class Dashboard {

    constructor(userData = {}) {
        this.user = userData;
    }

    render() {

        const dashboard =
            document.getElementById("dashboard");

        if (!dashboard) {
            console.error(
                "Dashboard element not found!"
            );
            return;
        }

        dashboard.innerHTML = `

        <div class="dashboard">

            <div class="dashboard-header">

                <div class="dashboard-title">

                    <h1>
                        Welcome,
                        ${this.user.name || "User"}
                    </h1>

                    <p>
                        Track your fitness journey
                    </p>

                </div>

                <div class="profile-avatar">

                    ${(this.user.name || "U")
                        .charAt(0)
                        .toUpperCase()}

                </div>

            </div>

            <div class="summary-grid">

                <div class="summary-card">
                    <h3>BMI</h3>
                    <h2>${this.user.bmi || "--"}</h2>
                </div>

                <div class="summary-card">
                    <h3>TDEE</h3>
                    <h2>${this.user.tdee || "--"}</h2>
                </div>

                <div class="summary-card">
                    <h3>Calories</h3>
                    <h2>${this.user.dailyCalories || 0}</h2>
                </div>

                <div class="summary-card">
                    <h3>Streak</h3>
                    <h2>${this.user.workoutStreak || 0}</h2>
                </div>

            </div>

            <div class="workout-section">

                <h2>Today's Workout</h2>

                <div class="workout-card">

                    <ul class="workout-list">

                        ${this.renderWorkouts()}

                    </ul>

                </div>

            </div>

            <div class="actions">

                <button class="action-btn">
                    Log Workout
                </button>

                <button class="action-btn">
                    Log Meal
                </button>

            </div>

        </div>

        `;
    }

    renderWorkouts() {

        const workouts =
            this.user.todayWorkout || [];

        if (workouts.length === 0) {

            return `
                <li>
                    No workout assigned today
                </li>
            `;
        }

        return workouts
            .map(workout =>
                `<li>${workout}</li>`
            )
            .join("");
    }

}
