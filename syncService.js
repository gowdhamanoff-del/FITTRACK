import { FirebaseService } from "./firebaseService.js";

export class SyncService {

```
/*
==========================
SAVE LOCAL DATA
==========================
*/

static saveLocal(userData) {

    localStorage.setItem(
        "fittrack_user",
        JSON.stringify(userData)
    );

}

/*
==========================
LOAD LOCAL DATA
==========================
*/

static loadLocal() {

    const data =
        localStorage.getItem(
            "fittrack_user"
        );

    return data
        ? JSON.parse(data)
        : null;

}

/*
==========================
SYNC TO FIREBASE
==========================
*/

static async syncToFirebase(
    uid,
    userData
) {

    try {

        await FirebaseService.saveUser(
            uid,
            userData
        );

        console.log(
            "Firebase Sync Success"
        );

        return true;

    } catch (error) {

        console.error(
            "Firebase Sync Error:",
            error
        );

        return false;

    }

}

/*
==========================
LOAD FROM FIREBASE
==========================
*/

static async loadFromFirebase(
    uid
) {

    try {

        const userData =
            await FirebaseService.loadUser(
                uid
            );

        if (userData) {

            this.saveLocal(
                userData
            );

        }

        return userData;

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
FULL SYNC
==========================
*/

static async fullSync(uid) {

    try {

        const localData =
            this.loadLocal();

        if (localData) {

            await this.syncToFirebase(
                uid,
                localData
            );

        }

        const latestData =
            await this.loadFromFirebase(
                uid
            );

        return latestData;

    } catch (error) {

        console.error(
            "Sync Error:",
            error
        );

        return null;

    }

}

/*
==========================
CLEAR LOCAL DATA
==========================
*/

static clearLocal() {

    localStorage.removeItem(
        "fittrack_user"
    );

}
```

}
