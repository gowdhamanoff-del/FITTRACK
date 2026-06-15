import {
getFirestore,
doc,
setDoc,
getDoc,
updateDoc,
deleteDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const db = getFirestore();

export class FirebaseService {

```
/*
==========================
SAVE USER
==========================
*/

static async saveUser(uid, userData) {

    try {

        await setDoc(

            doc(db, "users", uid),

            userData

        );

        return true;

    } catch (error) {

        console.error(
            "Save Error:",
            error
        );

        return false;

    }

}

/*
==========================
LOAD USER
==========================
*/

static async loadUser(uid) {

    try {

        const userRef =

            doc(
                db,
                "users",
                uid
            );

        const snapshot =

            await getDoc(
                userRef
            );

        if (
            snapshot.exists()
        ) {

            return snapshot.data();

        }

        return null;

    } catch (error) {

        console.error(
            "Load Error:",
            error
        );

        return null;

    }

}

/*
==========================
UPDATE USER
==========================
*/

static async updateUser(
    uid,
    updatedData
) {

    try {

        await updateDoc(

            doc(
                db,
                "users",
                uid
            ),

            updatedData

        );

        return true;

    } catch (error) {

        console.error(
            "Update Error:",
            error
        );

        return false;

    }

}

/*
==========================
DELETE USER
==========================
*/

static async deleteUser(uid) {

    try {

        await deleteDoc(

            doc(
                db,
                "users",
                uid
            )

        );

        return true;

    } catch (error) {

        console.error(
            "Delete Error:",
            error
        );

        return false;

    }

}
```

}
