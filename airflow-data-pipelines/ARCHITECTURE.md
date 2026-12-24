# Architecture

Airflow examples and pipeline definitions.

```mermaid
flowchart LR
    E1["DAG definitions"]
    E2["Airflow scheduler"]
    E3["pipeline tasks"]
    E1 --> E2 --> E3
```

## Hosting requirements

Scheduled hosting needs an Airflow environment and scoped connection settings.
