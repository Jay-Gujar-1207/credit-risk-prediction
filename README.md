# Credit Risk Prediction

An end-to-end credit risk assessment application that predicts the probability of loan default from applicant and loan information.

The project combines a calibrated XGBoost machine learning model, a FastAPI backend, and a React frontend. It provides a default probability, a Low Risk / High Risk result, the model decision threshold, and a local assessment history.

## Live Demo

- **Frontend:** https://credit-risk-predictionfrontend.vercel.app/
- **Backend API:** https://credit-risk-prediction-gzk1.onrender.com/
- **Swagger API Documentation:** https://credit-risk-prediction-gzk1.onrender.com/docs

## Project Components

| Component | Description | Documentation |
|---|---|---|
| Backend | FastAPI REST API that loads the trained model and returns credit risk predictions | [Backend README](./Backend/README.md) |
| Frontend | React and Vite dashboard for entering loan applications and viewing assessments | [Frontend README](./Frontend/README.md) |

## How It Works

```text
Applicant and Loan Details
          |
          v
React Frontend
          |
          v
Input Validation
          |
          v
FastAPI Backend
          |
          v
Calibrated XGBoost Model
          |
          v
Default Probability and Risk Label
          |
          v
React Dashboard and Local History
```

## Features

- Applicant and loan information form
- Default probability prediction
- Low Risk / High Risk classification
- Model decision threshold
- Browser-based assessment history
- Client-side form validation
- Backend health monitoring
- Responsive desktop, tablet, and mobile layout
- Dockerized FastAPI backend
- Render backend deployment
- Vercel frontend deployment

## Tech Stack

| Area | Technologies |
|---|---|
| Machine Learning | XGBoost, Scikit-learn, Pandas, NumPy, Joblib |
| Backend | Python 3.12, FastAPI, Pydantic, Uvicorn |
| Frontend | React, JavaScript, Vite, CSS |
| Storage | Browser LocalStorage |
| Deployment | Docker, Render, Vercel |
| Version Control | Git and GitHub |

## Model

The deployed model is a RandomizedSearchCV-tuned XGBoost pipeline wrapped in 5-fold Sigmoid probability calibration.

- **Decision threshold:** `0.4903`
- **Test accuracy:** 94.0%
- **Default precision:** 97.0%
- **Default recall:** 74.0%
- **Default F1-score:** 84.0%

The model estimates the probability of loan default and compares it with the decision threshold to produce a Low Risk or High Risk label.

> These metrics reflect performance on the held-out test split and are not a guarantee of performance on unseen applicants.

## Project Structure

```text
credit-risk-prediction/
├── Backend/
│   ├── api/
│   │   ├── __init__.py
│   │   └── main.py
│   ├── models/
│   │   ├── best_threshold.pkl
│   │   └── credit_risk_model.pkl
│   ├── src/
│   │   └── predict.py
│   ├── Dockerfile
│   ├── requirements-api.txt
│   └── README.md
├── Frontend/
│   ├── src/
│   ├── .env.example
│   ├── package.json
│   ├── vite.config.js
│   └── README.md
└── README.md
```

## API

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/` | Health check |
| `POST` | `/predict` | Predict loan default probability and risk label |

Example request:

```json
{
  "person_age": 26,
  "person_income": 38000,
  "person_home_ownership": "RENT",
  "person_emp_length": 2,
  "loan_intent": "DEBTCONSOLIDATION",
  "loan_grade": "C",
  "loan_amnt": 12000,
  "loan_int_rate": 13.8,
  "cb_person_default_on_file": "N",
  "cb_person_cred_hist_length": 4
}
```

## Run Locally

### Backend

```bash
cd Backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements-api.txt
uvicorn api.main:app --reload
```

The backend will run at `http://localhost:8000`.

### Frontend

In a second terminal:

```bash
cd Frontend
npm install
cp .env.example .env
npm run dev
```

The frontend will run at `http://localhost:5173`.

The `.env` file should contain:

```text
VITE_API_URL=http://localhost:8000
```

For complete setup, deployment, and architecture details, see:

- [Backend README](./Backend/README.md)
- [Frontend README](./Frontend/README.md)

## Limitations

- Assessment history is stored only in the user's browser.
- The project is a portfolio demonstration and is not intended for real lending decisions.
- The backend is public and does not currently use authentication.
- Model performance should be monitored and re-evaluated before any production underwriting use.

## Author

**Jay Gujar**

- GitHub: https://github.com/Jay-Gujar-1207
- Repository: https://github.com/Jay-Gujar-1207/credit-risk-prediction
