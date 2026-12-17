import os
from contextlib import asynccontextmanager
from typing import Literal
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from src.predict import clear_model, load_model, predict_credit_risk


@asynccontextmanager
async def lifespan(app: FastAPI):
    load_model()
    yield
    clear_model()


app = FastAPI(
    title="Credit Risk Prediction API",
    description="API for predicting loan default risk",
    version="1.0.0",
    lifespan=lifespan,
)

allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
frontend_url = os.getenv("FRONTEND_URL")
if frontend_url:
    allowed_origins.append(frontend_url)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class LoanApplication(BaseModel):
    person_age: int = Field(..., ge=18, le=100)
    person_income: float = Field(..., gt=0)
    person_home_ownership: Literal["RENT", "MORTGAGE", "OWN", "OTHER"]
    person_emp_length: float = Field(..., ge=0, le=60)
    loan_intent: Literal[
        "EDUCATION",
        "MEDICAL",
        "VENTURE",
        "PERSONAL",
        "DEBTCONSOLIDATION",
        "HOMEIMPROVEMENT",
    ]
    loan_grade: Literal["A", "B", "C", "D", "E", "F", "G"]
    loan_amnt: float = Field(..., gt=0)
    loan_int_rate: float = Field(..., ge=0, le=100)
    cb_person_default_on_file: Literal["N", "Y"]
    cb_person_cred_hist_length: int = Field(..., ge=0, le=60)


@app.get("/")
def health_check():
    return {
        "status": "healthy",
        "message": "Credit Risk Prediction API is running...",
    }


@app.post("/predict")
def predict(data: LoanApplication):
    try:
        result = predict_credit_risk(data.model_dump())
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {exc}") from exc

    return {
        "default_probability": result["default_probability"],
        "prediction": result["prediction"],
        "threshold": result["threshold"],
        "loan_percent_income": result["loan_percent_income"],
        "prediction_label": "High Risk" if result["prediction"] == 1 else "Low Risk",
    }