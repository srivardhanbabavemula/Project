# Architecture

Kafka Streams examples and Docker dependencies.

```mermaid
flowchart LR
    E1["Producer"]
    E2["Kafka input topic"]
    E3["stream processor"]
    E4["output topic"]
    E1 --> E2 --> E3 --> E4
```

## Hosting requirements

Continuous operation requires a broker and worker host.
