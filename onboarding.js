export class Onboarding {

```
constructor() {

    this.userData = {};

}

/*
==========================
SAVE USER DATA
==========================
*/

saveUser(formData) {

    this.userData = {

        ...formData,

        bmi: this.calculateBMI(
            formData.weight,
            formData.height
        ),

        bmr: this.calculateBMR(
            formData.gender,
            formData.weight,
            formData.height,
            formData.age
        )

    };

    this.userData.tdee =
        this.calculateTDEE(
            this.userData.bmr,
            formData.activityLevel
        );

    localStorage.setItem(
        "fittrack_user",
        JSON.stringify(
            this.userData
        )
    );

    return this.userData;
}

/*
==========================
BMI
==========================
*/

calculateBMI(weight, height) {

    const heightInMeters =
        height / 100;

    const bmi =
        weight /
        (
            heightInMeters *
            heightInMeters
        );

    return bmi.toFixed(1);

}

/*
==========================
BMR
==========================
*/

calculateBMR(
    gender,
    weight,
    height,
    age
) {

    if (
        gender.toLowerCase() ===
        "male"
    ) {

        return Math.round(
            (10 * weight) +
            (6.25 * height) -
            (5 * age) +
            5
        );

    }

    return Math.round(
        (10 * weight) +
        (6.25 * height) -
        (5 * age) -
        161
    );

}

/*
==========================
TDEE
==========================
*/

calculateTDEE(
    bmr,
    activityLevel
) {

    const multipliers = {

        sedentary: 1.2,

        light: 1.375,

        moderate: 1.55,

        active: 1.725,

        athlete: 1.9

    };

    return Math.round(
        bmr *
        (
            multipliers[
                activityLevel
            ] || 1.2
        )
    );

}

/*
==========================
LOAD USER
==========================
*/

loadUser() {

    return JSON.parse(
        localStorage.getItem(
            "fittrack_user"
        )
    );

}

/*
==========================
CLEAR USER
==========================
*/

clearUser() {

    localStorage.removeItem(
        "fittrack_user"
    );

}
```

}
