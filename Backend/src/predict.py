from pathlib import Path
import joblib
import pandas as pd

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "models" / "credit_risk_model.pkl"
THRESHOLD_PATH = BASE_DIR / "models" / "best_threshold.pkl"

INPUT_FEATURES = [
    "person_age",
    "person_income",
    "person_home_ownership",
    "person_emp_length",
    "loan_intent",
    "loan_grade",
    "loan_amnt",
    "loan_int_rate",
    "cb_person_default_on_file",
    "cb_person_cred_hist_length",
]

MODEL_FEATURES = [
    "person_age",
    "person_income",
    "person_home_ownership",
    "person_emp_length",
    "loan_intent",
    "loan_grade",
    "loan_amnt",
    "loan_int_rate",
    "loan_percent_income",
    "cb_person_default_on_file",
    "cb_person_cred_hist_length",
]

ml_model = {}


def load_model() -> None:
    ml_model["model"] = joblib.load(MODEL_PATH)
    ml_model["threshold"] = float(joblib.load(THRESHOLD_PATH))


def clear_model() -> None:
    ml_model.clear()


def predict_credit_risk(loan_data: dict) -> dict:
    if not ml_model:
        load_model()

    missing_features = [f for f in INPUT_FEATURES if f not in loan_data]
    if missing_features:
        raise ValueError(f"Missing required features: {missing_features}")


    features = dict(loan_data)
    features["loan_percent_income"] = round(
        features["loan_amnt"] / features["person_income"], 2
    )

    input_df = pd.DataFrame([features])[MODEL_FEATURES]

    default_probability = float(ml_model["model"].predict_proba(input_df)[0, 1])
    threshold = ml_model["threshold"]
    prediction = int(default_probability >= threshold)

    return {
        "default_probability": round(default_probability, 4),
        "prediction": prediction,
        "threshold": round(threshold, 4),
        "loan_percent_income": features["loan_percent_income"],
    }


if __name__ == "__main__":
    sample_application = {
        "person_age": 25,
        "person_income": 55000.0,
        "person_home_ownership": "RENT",
        "person_emp_length": 3.0,
        "loan_intent": "PERSONAL",
        "loan_grade": "B",
        "loan_amnt": 10000.0,
        "loan_int_rate": 11.5,
        "cb_person_default_on_file": "N",
        "cb_person_cred_hist_length": 4,
    }
    print(predict_credit_risk(sample_application))