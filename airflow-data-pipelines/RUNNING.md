# Running this project

## Prerequisites

Airflow runtime and the dependencies listed under examples.

## Local workflow

Inspect examples/requirements.txt and examples/Dockerfile. Validate DAG parsing before enabling scheduling.

## Hosting

Scheduled hosting needs an Airflow environment and scoped connection settings.

[Airflow examples and pipeline definitions](https://airflow-data-pipelines.vercel.app/). To run the same demo locally, run `python -m http.server 8000 --directory hosted` from this project folder and open `http://localhost:8000`.
