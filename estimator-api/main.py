from fastapi import FastAPI, HTTPException
import requests
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace "*" with ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ML_API = "http://localhost:8000"

@app.post("/estimate")
def estimate_price(data):
    try:
        # Wrap the frontend payload into the "data" key expected by the ML model
        ml_payload = {
            "data": [data.dict()]
        }
        
        # Send to ML model on port 800
        res = requests.post("http://localhost:800/predict", json=ml_payload)
        
        # Check if the ML model returned an error
        if res.status_code != 200:
            return res.json()
            
        return res.json()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))