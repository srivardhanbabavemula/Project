# Running this project

## Prerequisites

Docker, the services in docker-compose.yml, and model/data fixtures.

## Local workflow

Follow the root README and the load-test guide. Confirm health before sending a synthetic scoring request.

## Hosting

The complete stack needs its database and supporting services. Use only synthetic transaction data for a public demo.

[Containerized fraud scoring and dashboard](https://real-time-fraud-detection-platform-three.vercel.app/). To run the same demo locally, run `python -m http.server 8000 --directory hosted` from this project folder and open `http://localhost:8000`.
