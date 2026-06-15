# Fit-Track API Documentation

## Version

v1.0

---

# Base URL

```text
https://api.fit-track.com/v1
```

---

# Authentication

All protected endpoints require a Firebase Authentication token.

Example:

```http
Authorization: Bearer <firebase_token>
```

---

# User APIs

## Get User Profile

### Endpoint

```http
GET /users/{uid}
```

### Response

```json
{
  "uid": "abc123",
  "name": "John Doe",
  "age": 24,
  "height": 175,
  "weight": 72,
  "goal": "muscleGain"
}
```

---

## Update User Profile

### Endpoint

```http
PUT /users/{uid}
```

### Request

```json
{
  "weight": 75,
  "goal": "weightLoss"
}
```

---

# Workout APIs

## Get Workout Plan

### Endpoint

```http
GET /workouts/{uid}
```

### Response

```json
{
  "Monday": [
    "Push Up",
    "Squat",
    "Plank"
  ]
}
```

---

## Complete Workout

### Endpoint

```http
POST /workouts/complete
```

### Request

```json
{
  "uid": "abc123",
  "date": "2026-06-15",
  "completed": true
}
```

---

# Diet APIs

## Get Meal Plan

### Endpoint

```http
GET /diet/{uid}
```

### Response

```json
{
  "dailyCalories": 2200,
  "protein": 140,
  "carbs": 250,
  "fat": 60
}
```

---

## Add Food Log

### Endpoint

```http
POST /diet/log
```

### Request

```json
{
  "food": "Egg",
  "quantity": 2
}
```

---

# Stats APIs

## Get User Statistics

### Endpoint

```http
GET /stats/{uid}
```

### Response

```json
{
  "bmi": 23.1,
  "streak": 12,
  "weightLost": 4.2
}
```

---

# Premium APIs

## Get Subscription Status

### Endpoint

```http
GET /subscription/{uid}
```

### Response

```json
{
  "plan": "Pro",
  "status": "active",
  "expiry": "2027-06-15"
}
```

---

## Create Checkout Session

### Endpoint

```http
POST /subscription/checkout
```

### Request

```json
{
  "plan": "Pro"
}
```

---

# AI Coach APIs

## Generate Recommendation

### Endpoint

```http
POST /ai/recommendation
```

### Request

```json
{
  "goal": "muscleGain",
  "weight": 72
}
```

### Response

```json
{
  "recommendation": "Increase protein intake to 140g daily."
}
```

---

# Wearables APIs

## Sync Fitbit Data

### Endpoint

```http
POST /wearables/fitbit
```

### Response

```json
{
  "steps": 10500,
  "heartRate": 72,
  "sleep": 7.5
}
```

---

# Error Responses

## Unauthorized

```json
{
  "error": "Unauthorized"
}
```

## Not Found

```json
{
  "error": "Resource Not Found"
}
```

## Server Error

```json
{
  "error": "Internal Server Error"
}
```

---

# Future APIs

* Apple Health Integration
* Google Fit Integration
* Friend Challenges
* Leaderboards
* AI Video Coach
* Nutrition Scanner

---

© 2026 Fit-Track API Documentation
