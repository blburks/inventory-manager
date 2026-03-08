# Inventory Manager

A full-stack Angular web application for managing inventory items using the [restful-api.dev](https://restful-api.dev) public API.

## Tech Stack

- Angular (latest)
- Tailwind CSS
- TypeScript
- restful-api.dev Public API

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- Angular CLI (`npm install -g @angular/cli`)

### Installation

1. Clone the repository:
```
   git clone <your-repo-url>
   cd inventory-manager
```

2. Install dependencies:
```
   npm install
```

3. Run the development server:
```
   ng serve
```

4. Open your browser at `http://localhost:4200`

## Features

- View all inventory objects from the public API
- View details for a single object
- Create a new object with form validation
- Edit an existing object
- Delete an object
- Login page with basic authentication
- 404 page for unknown routes

## Test Login Credentials

- Email: admin@test.com
- Password: password123

## API

Base URL: `https://api.restful-api.dev/objects`