# Architecture

Azure Data Factory core samples.

```mermaid
flowchart LR
    E1["Linked source"]
    E2["Data Factory pipeline"]
    E3["destination"]
    E1 --> E2 --> E3
```

## Hosting requirements

Live execution needs an authorized Azure account and scoped linked services.
