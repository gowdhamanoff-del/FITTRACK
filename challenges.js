export class Challenges {

```
constructor(userData) {

    this.user = userData;

    this.challenges = [
        {
            id: 1,
            title: "7-Day Workout Streak",
            target: 7,
            current: 0,
            reward: 100,
            type: "workout"
        },

        {
            id: 2,
            title: "Burn 2000 Calories",
            target: 2000,
            current: 0,
            reward: 150,
            type: "calories"
        },

        {
            id: 3,
            title: "Log Meals for 5 Days",
            target: 5,
            current: 0,
            reward: 80,
            type: "diet"
        },

        {
            id: 4,
            title: "Complete 20 Workouts",
            target: 20,
            current: 0,
            reward: 300,
            type: "workout"
        }
    ];

}

/*
==========================
UPDATE PROGRESS
==========================
*/

updateChallenge(type, value) {

    this.challenges.forEach(challenge => {

        if (challenge.type === type) {

            challenge.current += value;

            if (
                challenge.current >
                challenge.target
            ) {
                challenge.current =
                challenge.target;
            }

        }

    });

}

/*
==========================
CHECK COMPLETION
==========================
*/

getCompletedChallenges() {

    return this.challenges.filter(
        challenge =>
        challenge.current >=
        challenge.target
    );

}

/*
==========================
TOTAL REWARDS
==========================
*/

getRewardPoints() {

    let total = 0;

    this.getCompletedChallenges()
        .forEach(challenge => {

            total += challenge.reward;

        });

    return total;

}

/*
==========================
ACTIVE CHALLENGES
==========================
*/

getActiveChallenges() {

    return this.challenges.filter(
        challenge =>
        challenge.current <
        challenge.target
    );

}

/*
==========================
PROGRESS %
==========================
*/

getProgress(challengeId) {

    const challenge =
        this.challenges.find(
            item =>
            item.id === challengeId
        );

    if (!challenge) {
        return 0;
    }

    return Math.round(
        (challenge.current /
        challenge.target) * 100
    );

}

/*
==========================
FULL REPORT
==========================
*/

generateReport() {

    return {

        activeChallenges:
            this.getActiveChallenges(),

        completedChallenges:
            this.getCompletedChallenges(),

        rewardPoints:
            this.getRewardPoints()

    };

}
```

}
