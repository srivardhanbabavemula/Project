# Architecture

Document QA sample and upstream framework collections.

```mermaid
flowchart LR
    E1["Documents"]
    E2["parsing and index"]
    E3["retrieval"]
    E4["generated answer"]
    E1 --> E2 --> E3 --> E4
```

## Hosting requirements

A hosted demo needs authorized model access and a sanitized document collection.
