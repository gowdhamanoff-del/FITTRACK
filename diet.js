export class Diet {

```
constructor(foodDatabase = []) {

    this.foods = foodDatabase;

    this.mealLog = [];

}

/*
==========================
SEARCH FOOD
==========================
*/

searchFood(foodName) {

    return this.foods.filter(food =>
        food.name
            .toLowerCase()
            .includes(
                foodName.toLowerCase()
            )
    );

}

/*
==========================
ADD FOOD
==========================
*/

addFood(foodId, quantity = 1) {

    const food =
        this.foods.find(
            item => item.id === foodId
        );

    if (!food) {
        return false;
    }

    this.mealLog.push({

        ...food,

        quantity,

        totalCalories:
            food.calories * quantity,

        totalProtein:
            food.protein * quantity,

        totalCarbs:
            food.carbs * quantity,

        totalFat:
            food.fat * quantity

    });

    return true;
}

/*
==========================
REMOVE FOOD
==========================
*/

removeFood(index) {

    this.mealLog.splice(index, 1);

}

/*
==========================
TOTAL CALORIES
==========================
*/

getTotalCalories() {

    return this.mealLog.reduce(

        (total, food) =>
            total +
            food.totalCalories,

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

        (total, food) =>
            total +
            food.totalProtein,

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

        (total, food) =>
            total +
            food.totalCarbs,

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

        (total, food) =>
            total +
            food.totalFat,

        0

    );

}

/*
==========================
DAILY REPORT
==========================
*/

generateReport() {

    return {

        totalFoods:
            this.mealLog.length,

        calories:
            this.getTotalCalories(),

        protein:
            this.getTotalProtein(),

        carbs:
            this.getTotalCarbs(),

        fat:
            this.getTotalFat(),

        meals:
            this.mealLog

    };

}
```

}
