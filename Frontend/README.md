# Credit Risk Prediction – Frontend

React (Vite) dashboard for the FastAPI Credit Risk Prediction API. Enter a loan application, get the default probability, risk label and decision threshold, and keep a local history of predictions.

## Run

```bash
npm install
cp .env.example .env     # set VITE_API_URL if your API is not on localhost:8000
npm run dev              # http://localhost:5173
```

Start the backend separately (from the folder that contains `src/` and `models/`):

```bash
uvicorn src.main:app --reload --port 8000
```

The backend's CORS list already allows `http://localhost:5173`. For a deployed frontend, set `FRONTEND_URL` on the backend to your frontend's URL.

## API contract

`POST /predict` body: `person_age, person_income, person_home_ownership, person_emp_length, loan_intent, loan_grade, loan_amnt, loan_int_rate, cb_person_default_on_file, cb_person_cred_hist_length`

Response: `default_probability, prediction, threshold, loan_percent_income, prediction_label`

`GET /` is polled every 30s for the "API connected" indicator.

## Structure

```
src/
  App.jsx               state, submit flow, health polling, history persistence
  api.js                predictRisk(), checkApiHealth(), error formatting
  validate.js           client-side checks mirroring the Pydantic constraints
  constants.js          API URL, dropdown options (match backend Literals), form defaults
  components/           Sidebar, StatCards, LoanForm, Field, ResultPanel, HistoryTable
```
