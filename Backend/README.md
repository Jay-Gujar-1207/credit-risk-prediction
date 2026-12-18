# Credit Risk & Loan Default Prediction

An end-to-end Machine Learning project that predicts the probability of a borrower defaulting on a loan. The project uses a probability-calibrated XGBoost pipeline with an F1-optimized decision threshold and exposes predictions through a FastAPI REST API, packaged with Docker and deployed on Render.

## Live Demo

- **Live Frontend:** https://credit-risk-predictionfrontend.vercel.app/
- **Live API:** https://credit-risk-prediction-gzk1.onrender.com/
- **API Documentation (Swagger):** https://credit-risk-prediction-gzk1.onrender.com/docs
- **GitHub Repository:** https://github.com/Jay-Gujar-1207/credit-risk-prediction

## Project Overview

Evaluating credit risk is a core underwriting problem for banks and lending institutions. Accurately estimating default probability helps lenders balance approval rates against financial losses from unpaid loans.

This project develops a machine learning pipeline to estimate default risk from applicant demographics, income, employment history, loan terms, and credit bureau records.

The model uses **5-fold Sigmoid probability calibration** and an **F1-optimal threshold (`0.4903`)** to produce reliable risk probabilities alongside a clear **Low Risk / High Risk** decision.

## Dataset

This project uses the **[Credit Risk Dataset](https://www.kaggle.com/datasets/laotse/credit-risk-dataset)** by Lao Tse on Kaggle (`credit_risk_dataset.csv`), containing simulated credit bureau and loan application records.

> **Currency Note:** All monetary values (`person_income` and `loan_amnt`) are in **US Dollars (USD / $)**.

- **Size:** 32,581 raw rows and 12 columns (**31,522 rows** after removing duplicates and invalid age/employment outliers).
- **Target Variable:** `loan_status` (`0` = Paid / non-default, `1` = Default).
- **Training Range:** Loans range from **$500 to $35,000**, with `loan_percent_income` up to `0.83` (83% of annual income).

| Feature | Description |
|---|---|
| `person_age` | Applicant age in years (filtered to `18–100`) |
| `person_income` | Annual income (**USD**) |
| `person_home_ownership` | Housing status (`RENT`, `MORTGAGE`, `OWN`, `OTHER`) |
| `person_emp_length` | Employment length in years (filtered to `≤ 60`) |
| `loan_intent` | Purpose of the loan (`PERSONAL`, `EDUCATION`, `MEDICAL`, `VENTURE`, `HOMEIMPROVEMENT`, `DEBTCONSOLIDATION`) |
| `loan_grade` | Loan risk grade (`A` through `G`) |
| `loan_amnt` | Requested loan amount (**USD**) |
| `loan_int_rate` | Loan interest rate (%) |
| `loan_percent_income` | Loan-to-income ratio (`loan_amnt / person_income`, computed automatically by the API) |
| `cb_person_default_on_file` | Historical default on file (`Y` / `N`) |
| `cb_person_cred_hist_length` | Length of credit history in years |

## Tech Stack

- **Language:** Python 3.12
- **Data Analysis:** Pandas, NumPy, Matplotlib, Seaborn
- **Machine Learning:** Scikit-learn, XGBoost, SHAP
- **Model Serialization:** Joblib
- **API:** FastAPI, Pydantic, Uvicorn
- **Containerization:** Docker
- **Deployment:** Render
- **Version Control:** Git and GitHub

## Machine Learning Workflow

1. **Exploratory Data Analysis:** Analyzed default rates across income, loan-to-income ratio, interest rate, loan grade, and home ownership.
2. **Data Cleaning:** Removed duplicate rows and filtered unrealistic outliers (`person_age` outside `18–100`, `person_emp_length > 60`, and non-positive `loan_amnt`).
3. **Train-Test Split:** Used an 80/20 stratified split (`random_state=42`) to preserve the class imbalance across training and test sets.
4. **Preprocessing:** Built `ColumnTransformer` pipelines for median numeric imputation, constant categorical imputation, and one-hot encoding (`handle_unknown="ignore"`).
5. **Model Comparison:** Benchmarked class-balanced Logistic Regression against XGBoost (`scale_pos_weight`) using 5-fold Stratified Cross-Validation.
6. **Hyperparameter Tuning:** Tuned XGBoost with `RandomizedSearchCV` (100 iterations, 5-fold CV) optimizing Average Precision (PR-AUC).
7. **Probability Calibration & Threshold Tuning:** Wrapped the tuned XGBoost pipeline in 5-fold Sigmoid `CalibratedClassifierCV` and selected an F1-optimal decision threshold of `0.4903`.
8. **Explainability (SHAP):** Verified global feature importance and single-applicant risk drivers using `TreeExplainer` averaged across all 5 calibrated folds.
9. **Deployment:** Serialized the calibrated model and threshold with Joblib, exposed them via FastAPI, and containerized the service with Docker.

## Model Performance

### 5-Fold Stratified Cross-Validation (Training Set)

| Model | ROC-AUC | Accuracy | Precision | Recall | F1-Score |
|---|---:|---:|---:|---:|---:|
| Logistic Regression (Baseline) | 0.8705 | 0.8116 | 0.5448 | 0.7781 | 0.6408 |
| **XGBoost (Selected)** | **0.9465** | **0.9218** | **0.8361** | **0.7936** | **0.8142** |

### Held-Out Test Set Evaluation (6,305 Samples)

The deployed model is a **RandomizedSearchCV-tuned XGBoost pipeline** wrapped in **5-fold Sigmoid `CalibratedClassifierCV`** with a decision threshold of **`0.4903`**.

| Metric | Test-Set Result |
|---|---:|
| Accuracy | 94.0% |
| Precision (Default) | 97.0% |
| Recall (Default) | 74.0% |
| F1-Score (Default) | 84.0% |

**Classification Report (Calibrated XGBoost @ Threshold = 0.4903):**

| Class | Precision | Recall | F1-Score | Support |
|---|---:|---:|---:|---:|
| Paid (`0`) | 0.93 | 0.99 | 0.96 | 4,943 |
| Default (`1`) | 0.97 | 0.74 | 0.84 | 1,362 |
| **Weighted Avg** | **0.94** | **0.94** | **0.94** | **6,305** |

These metrics reflect performance on the held-out test split at the selected threshold and are not a guarantee of performance on unseen future applicants.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/` | Health check |
| `POST` | `/predict` | Predict loan default probability and risk label |

Interactive API documentation is available at `/docs` on the running service.

## Example Prediction Request

Send a `POST` request to `/predict` with applicant and loan details in JSON format. The API calculates `loan_percent_income` automatically from `loan_amnt / person_income`.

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

### Example Response

```json
{
  "default_probability": 0.0245,
  "prediction": 0,
  "threshold": 0.4903,
  "loan_percent_income": 0.32,
  "prediction_label": "Low Risk"
}
```

The probability shown is an example for the supplied applicant input. A prediction of `1` indicates High Risk, while `0` indicates Low Risk.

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
│   ├── .dockerignore
│   ├── .gitignore
│   ├── Dockerfile
│   ├── requirements-api.txt
│   └── README.md
└── Frontend/
    └── ...
```

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Jay-Gujar-1207/credit-risk-prediction.git
cd credit-risk-prediction/Backend
```

### 2. Create and activate a virtual environment

```bash
python -m venv .venv
```

Windows:

```bash
.venv\Scripts\activate
```

### 3. Install API dependencies

```bash
pip install -r requirements-api.txt
```

### 4. Start the API

```bash
uvicorn api.main:app --reload
```

Open `http://127.0.0.1:8000/docs` to test the prediction endpoint.

## Run with Docker

Build the image from the `Backend` directory:

```bash
docker build -t credit-risk-api .
```

Run the container:

```bash
docker run --rm -p 8000:8000 credit-risk-api
```

Open `http://localhost:8000/docs` to test the API.

## Key Learnings

- Building an end-to-end machine learning workflow from EDA to deployment.
- Preventing data leakage through preprocessing and pipeline design.
- Comparing classification models and tuning hyperparameters using cross-validation.
- Understanding the trade-off between precision and recall when selecting a classification threshold.
- Calibrating predicted probabilities and selecting a decision threshold.
- Saving and loading trained models with Joblib.
- Creating and validating REST APIs with FastAPI and Pydantic.
- Containerizing a machine learning application using Docker.
- Deploying a backend API from GitHub to Render.

## Limitations and Future Improvements

- Add automated tests and continuous integration.
- Monitor model performance and data drift as new applicant data becomes available.
- Retrain and re-calibrate the model when appropriate.
- Add database-backed prediction history and user authentication.
- Evaluate additional explainability and fairness checks for real-world underwriting use.

## Author

**Jay Gujar**

GitHub: https://github.com/Jay-Gujar-1207
