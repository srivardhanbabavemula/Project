# Running this project

## Prerequisites

Docker, the services in docker-compose.yml, and model/data fixtures.

## Local workflow

Follow the root README and the load-test guide. Confirm health before sending a synthetic scoring request.

## Hosting

The complete stack needs its database and supporting services. Use only synthetic transaction data for a public demo.

[Verified browser sample](https://portfolio-project-sample-demos.vercel.app/real-time-fraud-detection-platform/). To run the same demo locally, run `python -m http.server 8000 --directory hosted` from this project folder and open `http://localhost:8000`.
