# Running this project

## Prerequisites

Azure Data Factory account, linked services and an authorized data source.

## Local workflow

Start in core/README.md. Review the sample links and parameterize the source and destination before execution.

## Hosting

Live execution needs an authorized Azure account and scoped linked services.

[Azure Data Factory core samples](https://azure-data-factory-etl.vercel.app/). To run the same demo locally, run `python -m http.server 8000 --directory hosted` from this project folder and open `http://localhost:8000`.
