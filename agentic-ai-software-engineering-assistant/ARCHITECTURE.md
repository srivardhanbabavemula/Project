# Architecture

FastAPI software engineering assistant.

```mermaid
flowchart LR
    E1["API and authentication"]
    E2["agent workflow"]
    E3["data store and configured model provider"]
    E1 --> E2 --> E3
```

## Hosting requirements

A public demo requires scoped model credentials and restricted agent tools.
