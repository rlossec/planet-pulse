# PlanetPulse

PlanetPulse is a web application for exploring and monitoring environmental indicators across countries.

## Project Overview

### Objectives

- Record environmental indicators by country.
- Record environmental targets by country.
- Record environmental monitoring notes by country.
- Record environmental monitoring priorities by country.
- Generate AI report with the previous records
- Build a maintainable and scalable web application.
- Demonstrate the product through a functional prototype.

## Features

- Manage countries
- Manage Monitoring notes
- Manage environmental indicators
- Manage environmental targets
- Generate an AI-assisted environmental report
- Manage environmental monitoring priorities

## Technology

PlanetPulse is built with a Java backend, a native JavaScript frontend, and a PostgreSQL database.

| Component | Technology                 |
| --------- | -------------------------- |
| Backend   | Java 25, Spring Boot       |
| Frontend  | JavaScript, Web Components |
| Database  | PostgreSQL                 |

For more detailed technical information, see the [Developer Guide](https://github.com/rlossec/planet-pulse/wiki/Developer-Guide).

## Project Structure

```text
planet-pulse/
├── backend/       # Backend application and REST API
├── frontend/      # Web application
├── database/      # Database scripts and resources
├── docs/          # Project documentation and diagrams
└── README.md
```

## Getting Started

This is the short version. For checks see [Getting Started](https://github.com/rlossec/planet-pulse/wiki/Getting-Started) in the wiki.

### Prerequisites

Make sure the following tools are installed:

- Java 25
- JDK : 25.0.4
- PostgreSQL 18

### Installation

Clone the repository:

```bash
git clone https://github.com/rlossec/planet-pulse
```

```bash
cd planet-pulse
```

### Environment configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env # Windows `copy .env.example .env`.
```

Once copied, the two elements to configure are:

- `POSTGRES_PASSWORD`: the password for the PostgreSQL database;
- `REST_COUNTRIES_API_KEY`: the API key for REST Countries.

The other values in `.env` can generally keep their default/example values.

### Database creation

Run the following script to create the key database elements:

```bash
bash database/scripts/scenarios/01_full_restart.sh
```

For more information, see the [database setup guide](database/README.md).

### Launch Backend

To run the backend :

```bash
cd backend
```

```bash
./mvnw spring-boot:run
```
### Launch Frontend

The frontend can be served with the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension for VS Code.

1. Open the repository root (`planet-pulse/`) in VS Code.
2. Create the file `.vscode/settings.json` with this content:

```json
{
  "liveServer.settings.root": "/frontend",
  "liveServer.settings.port": 5500
}
```

## Documentation

### Developer Guide

The [Developer Guide](https://github.com/rlossec/planet-pulse/wiki/Developer-Guide) contains technical information for developers.

### Other pages

- [Architecture](https://github.com/rlossec/planet-pulse/wiki/Architecture)
- [API Endpoints](https://github.com/rlossec/planet-pulse/wiki/API-Endpoints)
- [Database scripts](database/README.md)
- [Data modelling](docs/mcd/README.md)

## Development

PlanetPulse is developed following a structured workflow, from requirements and modelling to implementation, testing and integration.

Contributions should follow the project's development conventions described in the [Developer Guide](https://github.com/rlossec/planet-pulse/wiki/Developer-Guide).

## Project Status

🚧 **In development**
