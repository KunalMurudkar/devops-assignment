# Project Management Dashboard

A frontend-only web application demonstrating a professional project management dashboard interface. This application is designed for DevSecOps demonstrations, focusing on containerization, CI/CD pipelines, and infrastructure deployment.

## Overview

This application provides a clean, modern interface for visualizing project management data including:
- **Dashboard Overview**: Statistics and key metrics
- **Active Projects**: Grid view of current projects with status and progress
- **Recent Tasks**: Table view of task assignments and deadlines

All data is static and hardcoded for demonstration purposes. No backend services or databases are required.

## Features

- Responsive design that works on desktop and mobile devices
- Modern UI with clean styling and smooth interactions
- Static data demonstration (no API calls or backend dependencies)
- Lightweight and fast-loading

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **Vanilla JavaScript**: Minimal client-side interactivity
- **Nginx**: Web server for serving static files

## Docker Usage

### Build the Docker Image

```bash
docker build -t project-dashboard .
```

### Run the Container

```bash
docker run -d -p 8080:80 --name dashboard project-dashboard
```

The application will be accessible at `http://localhost:8080`

### Using Docker Compose

Create a `docker-compose.yml` file:

```yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "8080:80"
    container_name: project-dashboard
```

Then run:

```bash
docker-compose up -d
```

## Security Considerations

This application is intentionally frontend-only with no authentication, user input processing, or sensitive data handling. This design choice highlights that:

- **Application code security** is separate from **infrastructure security**
- Infrastructure misconfigurations (e.g., exposed ports, missing firewall rules, insecure Terraform configurations) pose risks regardless of application complexity
- Security scanning tools focus on infrastructure vulnerabilities, container configurations, and deployment practices

## Deployment

This application is designed to be deployed to cloud VMs (e.g., GCP Compute Engine) where it can be:
- Served via public IP addresses
- Integrated into CI/CD pipelines (Jenkins)
- Scanned for security vulnerabilities
- Managed via Infrastructure as Code (Terraform)

## Project Structure

```
app/
├── Dockerfile          # Container definition
├── index.html          # Main HTML file
├── styles.css          # Styling
├── script.js           # JavaScript logic and dummy data
└── README.md           # This file
```

## Development

For local development without Docker, you can use any static file server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

Then access the application at `http://localhost:8000`

## License

This is a demonstration project for educational purposes.

