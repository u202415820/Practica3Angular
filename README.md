# The Wine Square Cellar Management Platform

## Description
Web application for managing wine cellars and preservation items for The Wine Square,
a company specialized in innovative wine maturation solutions.

## Features
- View all wine cellars with their preservation items, total bottles and available capacity
- Register new preservation items selecting wine type, wine and quantity
- Automatic cellar assignment based on wine type
- Capacity validation before registering a new item
- Internationalization support (English and Spanish)
- Responsive design using Angular Material

## Tech Stack
- Angular 21
- TypeScript
- Angular Material
- ngx-translate
- Angular Signals
- HttpClient
- json-server (fake API)

## Architecture
Domain-driven design with layered architecture organized by bounded contexts:
- `shared` - Base infrastructure and common UI components
- `preservation` - Cellars and preservation items management
- `winery` - Wine information from SampleAPI

## Setup

### Prerequisites
- Node.js v20+
- npm v11+
- json-server 0.17.4

### Installation
```bash
npm install
```

### Run fake API
```bash
cd server
json-server --watch db.json
```

### Run application
```bash
ng serve
```

Open `http://localhost:4200` in your browser.
