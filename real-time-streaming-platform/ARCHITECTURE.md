# Architecture

Confluent examples, Kafka Streams and Kafka tutorials.

```mermaid
flowchart LR
    E1["Source events"]
    E2["Kafka"]
    E3["selected stream topology"]
    E4["sink"]
    E1 --> E2 --> E3 --> E4
```

## Hosting requirements

Choose a concrete topology and host its broker and worker.
