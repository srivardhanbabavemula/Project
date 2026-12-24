# Architecture

Spark examples and processing source collections.

```mermaid
flowchart LR
    E1["Input fixture"]
    E2["Spark transformations"]
    E3["materialized output"]
    E1 --> E2 --> E3
```

## Hosting requirements

Deploy a selected bounded example or use a dedicated Spark runtime for larger jobs.
