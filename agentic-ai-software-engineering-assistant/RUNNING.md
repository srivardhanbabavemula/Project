# Running this project

## Prerequisites

Docker, PostgreSQL and the configured model provider.

## Local workflow

Inspect docker-compose.yml and pyproject.toml, set the documented secrets locally, then run the existing Compose stack and check health.

## Hosting

A public demo requires scoped model credentials and restricted agent tools.

[Verified browser sample](https://portfolio-project-sample-demos.vercel.app/agentic-ai-software-engineering-assistant/). To run the same demo locally, run `python -m http.server 8000 --directory hosted` from this project folder and open `http://localhost:8000`.
