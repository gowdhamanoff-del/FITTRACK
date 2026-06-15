import {
getAuth,
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut,
onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const auth = getAuth();

export class Auth {

```
/*
==========================
REGISTER USER
==========================
*/

static async register(
    email,
    password
) {

    try {

        const result =

            await createUserWithEmailAndPassword(

                auth,

                email,

                password

            );

        return {

            success: true,

            user: result.user

        };

    } catch (error) {

        console.error(error);

        return {

            success: false,

            message: error.message

        };

    }

}

/*
==========================
LOGIN USER
==========================
*/

static async login(
    email,
    password
) {

    try {

        const result =

            await signInWithEmailAndPassword(

                auth,

                email,

                password

            );

        return {

            success: true,

            user: result.user

        };

    } catch (error) {

        console.error(error);

        return {

            success: false,

            message: error.message

        };

    }

}

/*
==========================
LOGOUT USER
==========================
*/

static async logout() {

    try {

        await signOut(auth);

        return true;

    } catch (error) {

        console.error(error);

        return false;

    }

}

/*
==========================
CURRENT USER
==========================
*/

static getCurrentUser() {

    return auth.currentUser;

}

/*
==========================
AUTH LISTENER
==========================
*/

static onUserChanged(
    callback
) {

    onAuthStateChanged(

        auth,

        user => {

            callback(user);

        }

    );

}
```

}
