# LLM instructions

## Styling

Use TailwindCSS for styling
The site should to be responsive
The TailwindCSS theme colors is defined at app/app.css file

## Data fetching

This application interacts with an external REST API using specs on openapi.yaml file specification (the file is on the root of the project). The Kubb already generated all functions to interacts with the API on app/gen/clients/fetch. The function names are the operation ids on the OpenAPI specs on openapi.yaml file
