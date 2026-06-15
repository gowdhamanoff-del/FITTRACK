export class DietService {

```
constructor(foodDatabase = []) {

    this.foodDatabase = foodDatabase;

    this.mealLog = [];

}

/*
==========================
ADD MEAL
==========================
*/

addMeal(food, quantity = 1) {

    const meal = {

        id: Date.now(),

        name: food.name,

        quantity,

        calories:
            food.calories * quantity,

        protein:
            food.protein * quantity,

        carbs:
            food.carbs * quantity,

        fat:
            food.fat * quantity

    };

    this.mealLog.push(meal);

    this.saveMeals();

    return meal;

}

/*
==========================
REMOVE MEAL
==========================
*/

removeMeal(id) {

    this.mealLog =
        this.mealLog.filter(
            meal => meal.id !== id
        );

    this.saveMeals();

}

/*
==========================
TOTAL CALORIES
==========================
*/

getTotalCalories() {

    return this.mealLog.reduce(

        (total, meal) =>
            total + meal.calories,

        0

    );

}

/*
==========================
TOTAL PROTEIN
==========================
*/

getTotalProtein() {

    return this.mealLog.reduce(

        (total, meal) =>
            total + meal.protein,

        0

    );

}

/*
==========================
TOTAL CARBS
==========================
*/

getTotalCarbs() {

    return this.mealLog.reduce(

        (total, meal) =>
            total + meal.carbs,

        0

    );

}

/*
==========================
TOTAL FAT
==========================
*/

getTotalFat() {

    return this.mealLog.reduce(

        (total, meal) =>
            total + meal.fat,

        0

    );

}

/*
==========================
SEARCH FOOD
==========================
*/

searchFood(query) {

    return this.foodDatabase.filter(

        food =>

            food.name
                .toLowerCase()
                .includes(
                    query.toLowerCase()
                )

    );

}

/*
==========================
SAVE
==========================
*/

saveMeals() {

    localStorage.setItem(

        "fittrack_meals",

        JSON.stringify(
            this.mealLog
        )

    );

}

/*
==========================
LOAD
==========================
*/

loadMeals() {

    const data =

        localStorage.getItem(
            "fittrack_meals"
        );

    if (data) {

        this.mealLog =
            JSON.parse(data);

    }

}

/*
==========================
DAILY REPORT
==========================
*/

generateReport() {

    return {

        totalMeals:
            this.mealLog.length,

        calories:
            this.getTotalCalories(),

        protein:
            this.getTotalProtein(),

        carbs:
            this.getTotalCarbs(),

        fat:
            this.getTotalFat()

    };

}
```

}

