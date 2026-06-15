export class WorkoutService {

```
constructor() {

    this.workouts = [];

}

/*
==========================
ADD WORKOUT
==========================
*/

addWorkout(workout) {

    const newWorkout = {

        id: Date.now(),

        name:
            workout.name,

        category:
            workout.category || "General",

        sets:
            workout.sets || 3,

        reps:
            workout.reps || 10,

        calories:
            workout.calories || 0,

        completed: false,

        createdAt:
            new Date().toISOString()

    };

    this.workouts.push(
        newWorkout
    );

    this.save();

    return newWorkout;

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

    if (!workout) {

        return false;

    }

    workout.completed = true;

    workout.completedAt =
        new Date().toISOString();

    this.save();

    return true;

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

    this.save();

}

/*
==========================
GET ALL WORKOUTS
==========================
*/

getAllWorkouts() {

    return this.workouts;

}

/*
==========================
COMPLETED WORKOUTS
==========================
*/

getCompletedWorkouts() {

    return this.workouts.filter(
        workout =>
        workout.completed
    );

}

/*
==========================
TOTAL CALORIES
==========================
*/

getCaloriesBurned() {

    return this
        .getCompletedWorkouts()

        .reduce(

            (total, workout) =>
                total +
                workout.calories,

            0

        );

}

/*
==========================
TOTAL COMPLETED
==========================
*/

getCompletedCount() {

    return this
        .getCompletedWorkouts()
        .length;

}

/*
==========================
WORKOUT STREAK
==========================
*/

getWorkoutStreak() {

    return this
        .getCompletedCount();

}

/*
==========================
SAVE
==========================
*/

save() {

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

load() {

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
CLEAR
==========================
*/

clear() {

    this.workouts = [];

    this.save();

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

        completedWorkouts:
            this.getCompletedCount(),

        caloriesBurned:
            this.getCaloriesBurned(),

        streak:
            this.getWorkoutStreak()

    };

}
```

}
