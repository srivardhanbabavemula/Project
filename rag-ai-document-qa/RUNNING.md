# Running this project

## Prerequisites

Python environment, model connection and document fixture.

## Local workflow

Start with chat-your-data/README.md. Index only authorized sample documents and validate citations with a known question.

## Hosting

A hosted demo needs authorized model access and a sanitized document collection.

[Document QA sample and upstream framework collections](https://rag-ai-document-qa.vercel.app/). To run the same demo locally, run `python -m http.server 8000 --directory hosted` from this project folder and open `http://localhost:8000`.
