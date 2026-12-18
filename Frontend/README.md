# Credit Risk Prediction – Frontend

A React-based web application that allows users to assess loan default risk using a Machine Learning model through an integrated REST API. The application provides an interactive dashboard where users can enter applicant and loan details, receive a default probability and risk label, view the decision threshold, and maintain a local history of assessments.

**Live Demo:** https://credit-risk-predictionfrontend.vercel.app/

**Backend Repository:** [Credit Risk Prediction](https://github.com/Jay-Gujar-1207/credit-risk-prediction)

---

## Overview

This project provides a user-friendly interface for a Credit Risk Prediction system developed using React. It communicates with a backend REST API built using FastAPI, which uses a calibrated XGBoost model to estimate the probability of loan default.

Users can enter applicant information and loan terms through a structured form and receive a default probability, risk label, and decision threshold.

The frontend is designed as a responsive dashboard to make the assessment process simple and accessible.

## Features

- **Applicant and Loan Form:** Collects age, annual income, home ownership, employment length, loan purpose, loan amount, interest rate, loan grade, and credit history details.
- **Machine Learning Predictions:** Sends application details to the backend API and displays the predicted risk status.
- **Default Probability:** Displays the probability of default with a visual gauge.
- **Decision Threshold:** Displays the model threshold used to classify Low Risk and High Risk outcomes.
- **Assessment History:** Stores up to 100 successful assessments in browser LocalStorage.
- **History Summary:** Displays total, High Risk, and Low Risk assessment counts.
- **Form Validation:** Validates required fields and numeric ranges before submitting an assessment.
- **API Status Monitoring:** Checks backend availability and displays the connection status.
- **Error Handling:** Handles API errors, invalid responses, timeouts, and network failures.
- **Responsive Design:** Supports desktop, tablet, and mobile screen sizes.
- **Reset Functionality:** Clears the form and current assessment result.

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| Vite | Development server and build tool |
| CSS | Styling and responsive layout |
| Lucide React | Icons |
| Fetch API | Backend communication |
| LocalStorage | Storing assessment history |
| Vercel | Frontend deployment |

## Application Architecture

The frontend communicates with the deployed FastAPI backend to obtain credit risk predictions.

```text
        User
         |
         v
   React Frontend
         |
         v
   Applicant and Loan Form
         |
         v
   Input Validation
         |
         v
   Fetch API Request
         |
         v
   FastAPI Backend
         |
         v
   Calibrated XGBoost Model
         |
         v
   Prediction Response
         |
         v
   React Dashboard
         |
         v
   Display Probability,
   Risk Label and Threshold
```

## Backend Integration

The frontend communicates with the deployed backend through REST API endpoints.

**Backend URL:**

https://credit-risk-prediction-gzk1.onrender.com

**API Documentation:**

https://credit-risk-prediction-gzk1.onrender.com/docs

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Checks backend API health |
| POST | `/predict` | Predicts loan default probability and risk label |

### Sample Prediction Response

```json
{
  "default_probability": 0.0245,
  "prediction": 0,
  "threshold": 0.4903,
  "loan_percent_income": 0.32,
  "prediction_label": "Low Risk"
}
```

The frontend uses the prediction response to display the default probability, risk label, and decision threshold.

## Assessment History

The application stores successful assessment records in the browser's LocalStorage.

Each history entry includes:

- Assessment timestamp
- Applicant age
- Annual income
- Loan amount
- Home ownership
- Loan purpose
- Loan grade
- Predicted risk status
- Default probability

The dashboard also provides summary statistics based on the stored assessment history.

**Note:** Assessment history is stored locally in the browser. It is not shared between different users or devices.

## Project Structure

```text
credit-risk-prediction/
└── Frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Field.jsx
    │   │   ├── Header.jsx
    │   │   ├── HistoryTable.jsx
    │   │   ├── LoanForm.jsx
    │   │   └── ResultPanel.jsx
    │   ├── api.js
    │   ├── App.jsx
    │   ├── App.css
    │   ├── constants.js
    │   ├── index.css
    │   ├── main.jsx
    │   └── validate.js
    ├── .env.example
    ├── .gitignore
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    └── README.md
```

## Installation and Setup

Follow these steps to run the frontend application locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Jay-Gujar-1207/credit-risk-prediction.git
```

### 2. Navigate to the Frontend Directory

```bash
cd credit-risk-prediction/Frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure the Backend URL

Copy the example environment file:

```bash
cp .env.example .env
```

For local development, the `.env` file should contain:

```text
VITE_API_URL=http://localhost:8000
```

For a deployed backend, set the value to your Render API URL without a trailing slash.

### 5. Start the Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

### 6. Build for Production

```bash
npm run build
```

The production build will be generated in the `dist` directory.

## Deployment

The frontend is deployed using **Vercel**.

The application communicates with the deployed FastAPI backend hosted on Render.

- **Frontend Hosting:** Vercel
- **Backend Hosting:** Render
- **Backend Framework:** FastAPI
- **Frontend Framework:** React with Vite

In Vercel, configure the frontend root directory as `Frontend` and add this environment variable:

```text
VITE_API_URL=<your-deployed-backend-url>
```

## Limitations and Future Improvements

- Add user authentication and role-based access.
- Integrate a database for persistent prediction history.
- Add automated frontend tests and continuous integration.
- Improve accessibility and keyboard navigation.
- Add more advanced visualizations for risk factors and model explanations.

## Related Repository

**Backend Repository:** https://github.com/Jay-Gujar-1207/credit-risk-prediction

## Author

**Jay Gujar**

GitHub: https://github.com/Jay-Gujar-1207
