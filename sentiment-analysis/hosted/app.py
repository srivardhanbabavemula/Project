"""Run VADER on three built-in sample inputs for the public demo."""
from functools import lru_cache
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import HTMLResponse
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
SAMPLES = {
    "positive": "I love how quickly the team solved the problem!",
    "mixed": "The setup was easy, but I am disappointed by the results.",
    "negative": "I am frustrated that the app crashed again.",
}


@lru_cache(maxsize=1)
def analyzer():
    return SentimentIntensityAnalyzer()


@app.get("/", response_class=HTMLResponse)
def home():
    return Path(__file__).with_name("index.html").read_text(encoding="utf-8")


@app.get("/api/score/{sample}")
def score(sample: str):
    if sample not in SAMPLES:
        raise HTTPException(404, "Unknown synthetic sample")
    value = SAMPLES[sample]
    return {"sample": value, "scores": analyzer().polarity_scores(value)}
