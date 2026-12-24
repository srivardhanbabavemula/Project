# Running this project

## Prerequisites

Kafka stack and dependencies described in the existing manifests.

## Local workflow

Review the root README and Compose configuration. Start the broker locally and validate the topic input and output of a selected example.

## Hosting

Continuous operation requires a broker and worker host.

[Verified browser sample](https://portfolio-project-sample-demos.vercel.app/kafka-streams-examples/). To run the same demo locally, run `python -m http.server 8000 --directory hosted` from this project folder and open `http://localhost:8000`.
