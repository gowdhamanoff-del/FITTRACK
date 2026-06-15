import { storage } from "./firebase.js";

import {
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

export class StorageService {

    /*
    ==========================
    UPLOAD FILE
    ==========================
    */

    static async uploadFile(
        folder,
        file
    ) {

        try {

            const fileRef =
                ref(
                    storage,
                    `${folder}/${Date.now()}_${file.name}`
                );

            const snapshot =
                await uploadBytes(
                    fileRef,
                    file
                );

            const downloadURL =
                await getDownloadURL(
                    snapshot.ref
                );

            return {

                success: true,

                url: downloadURL

            };

        } catch (error) {

            console.error(
                "Upload Error:",
                error
            );

            return {

                success: false,

                error: error.message

            };

        }

    }

    /*
    ==========================
    GET FILE URL
    ==========================
    */

    static async getFileURL(
        filePath
    ) {

        try {

            const fileRef =
                ref(
                    storage,
                    filePath
                );

            return await getDownloadURL(
                fileRef
            );

        } catch (error) {

            console.error(
                "URL Error:",
                error
            );

            return null;

        }

    }

    /*
    ==========================
    DELETE FILE
    ==========================
    */

    static async deleteFile(
        filePath
    ) {

        try {

            const fileRef =
                ref(
                    storage,
                    filePath
                );

            await deleteObject(
                fileRef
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

}