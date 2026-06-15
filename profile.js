export class Profile {

    constructor(userData = {}) {

        this.user = userData;

    }



    getProfile() {

        return this.user;

    }

  

    updateProfile(updatedData) {

        this.user = {

            ...this.user,

            ...updatedData

        };

        localStorage.setItem(
            "fittrack_user",
            JSON.stringify(this.user)
        );

        return this.user;

    }


    getInitial() {

        if (!this.user.name) {
            return "U";
        }

        return this.user.name
            .charAt(0)
            .toUpperCase();

    }


    getBMIStatus() {

        const bmi =
            parseFloat(this.user.bmi);

        if (isNaN(bmi)) {
            return "Unknown";
        }

        if (bmi < 18.5) {
            return "Underweight";
        }

        if (bmi < 25) {
            return "Healthy";
        }

        if (bmi < 30) {
            return "Overweight";
        }

        return "Obese";

    }


    render() {

        const profile =
            document.getElementById("profile");

        if (!profile) return;

        profile.innerHTML = `

        <div class="profile-card">

            <div class="profile-avatar">

                ${this.getInitial()}

            </div>

            <h2>

                ${this.user.name || "User"}

            </h2>

            <p>

                ${this.user.email || "No Email"}

            </p>

            <hr>

            <p>
                <strong>Age:</strong>
                ${this.user.age || "--"}
            </p>

            <p>
                <strong>Gender:</strong>
                ${this.user.gender || "--"}
            </p>

            <p>
                <strong>Height:</strong>
                ${this.user.height || "--"} cm
            </p>

            <p>
                <strong>Weight:</strong>
                ${this.user.weight || "--"} kg
            </p>

            <p>
                <strong>BMI:</strong>
                ${this.user.bmi || "--"}
            </p>

            <p>
                <strong>Status:</strong>
                ${this.getBMIStatus()}
            </p>

            <p>
                <strong>Goal:</strong>
                ${this.user.goal || "--"}
            </p>

        </div>

        `;

    }

}
