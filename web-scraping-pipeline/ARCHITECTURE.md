# Architecture

Requests and Scrapy source collections.

```mermaid
flowchart LR
    E1["HTTP request"]
    E2["parser"]
    E3["selected records"]
    E1 --> E2 --> E3
```

## Hosting requirements

A hosted demo can use a fixed local fixture. Live scraping needs target permission and rate limits.
