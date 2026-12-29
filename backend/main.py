import json
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="API for Data transfer to frontend",
    description="This Backend is developed to show data transfer from backend to frontend",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["GET"],
    allow_headers=["*"],
)

DATA_FILE = Path(__file__).with_name("data.json")


def read_data():
    try:
        with DATA_FILE.open("r", encoding="utf-8") as file:
            return json.load(file)
    except (OSError, json.JSONDecodeError) as exc:
        raise HTTPException(
            status_code=500,
            detail="Could not read valid data from data.json",
        ) from exc


@app.get("/data", summary="Get portfolio data")
def data_get():
    return read_data()


@app.get("/introData", summary="Get intro data")
def get_intro_data():
    return read_data().get("introData", [])


@app.get("/skills", summary="Get skills")
def get_skills():
    return read_data().get("skills", [])
