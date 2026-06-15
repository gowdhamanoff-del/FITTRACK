export class Workout {
constructor() {

    this.workouts = [];

}

/*
==========================
ADD WORKOUT
==========================
*/

addWorkout(workout) {

    this.workouts.push({

        id: Date.now(),

        name: workout.name,

        sets: workout.sets,

        reps: workout.reps,

        calories:
            workout.calories || 0,

        completed: false

    });

    this.saveWorkouts();

}

/*
==========================
COMPLETE WORKOUT
==========================
*/

completeWorkout(id) {

    const workout =
        this.workouts.find(
            item => item.id === id
        );

    if (workout) {

        workout.completed = true;

        this.saveWorkouts();

    }

}

/*
==========================
DELETE WORKOUT
==========================
*/

deleteWorkout(id) {

    this.workouts =
        this.workouts.filter(
            item => item.id !== id
        );

    this.saveWorkouts();

}

/*
==========================
TOTAL CALORIES
==========================
*/

getCaloriesBurned() {

    return this.workouts

        .filter(
            workout =>
            workout.completed
        )

        .reduce(

            (total, workout) =>
                total +
                workout.calories,

            0

        );

}

/*
==========================
COMPLETED COUNT
==========================
*/

getCompletedCount() {

    return this.workouts.filter(

        workout =>
        workout.completed

    ).length;

}

/*
==========================
SAVE
==========================
*/

saveWorkouts() {

    localStorage.setItem(

        "fittrack_workouts",

        JSON.stringify(
            this.workouts
        )

    );

}

/*
==========================
LOAD
==========================
*/

loadWorkouts() {

    const data =

        localStorage.getItem(
            "fittrack_workouts"
        );

    if (data) {

        this.workouts =
            JSON.parse(data);

    }

}

/*
==========================
REPORT
==========================
*/

generateReport() {

    return {

        totalWorkouts:
            this.workouts.length,

        completed:
            this.getCompletedCount(),

        caloriesBurned:
            this.getCaloriesBurned()

    };

}

/*
==========================
RENDER
==========================
*/

render() {

    const workoutContainer =
        document.getElementById(
            "workout"
        );

    if (!workoutContainer)
        return;

    workoutContainer.innerHTML = `

    <div class="workout-card">

        <h2>
            Workout Tracker
        </h2>

        <ul class="workout-list">

            ${this.workouts
                .map(
                    workout =>

                    `
                    <li>

                        ${workout.name}

                        (${workout.sets} Sets,
                        ${workout.reps} Reps)

                        ${
                            workout.completed
                            ? "✅"
                            : "❌"
                        }

                    </li>
                    `
                )
                .join("")}

        </ul>

    </div>

    `;

}

}
