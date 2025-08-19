# Prometheus Node.js Monitoring

A Node.js application demonstrating Prometheus metrics integration with Express.js, including Grafana dashboards for visualization.

## Features

- Express.js REST API endpoints
- Prometheus metrics collection
- Grafana visualization
- Docker containerization
- Custom metrics:
  - Request duration
  - Request count
  - Active requests

## Prerequisites

- Docker
- Docker Compose
- Node.js 20.x (for local development)

## Quick Start

1. Clone the repository
2. Create `.env` file from example:
```bash
cp .env.example .env
```

3. Start the application using Docker Compose:
```bash
docker compose up -d
```

The following services will be available:
- Backend API: `http://localhost:3000`
- Prometheus: `http://localhost:9090`
- Grafana: `http://localhost:3001`

## API Endpoints

- `GET /`: Welcome message
- `GET /users`: Test endpoint with computation
- `GET /cpus`: Test endpoint with delay
- `GET /metrics`: Prometheus metrics endpoint

## Metrics

The application collects the following metrics:

- `request_duration_seconds`: Duration of HTTP requests
- `total_requests`: Total number of incoming requests
- `active_requests`: Current number of active requests

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

## Docker Configuration

The application includes:
- Multi-container setup with Docker Compose
- Prometheus configuration
- Grafana dashboard
- Network isolation using Docker network

## Environment Variables

- `PORT`: Application port (default: 3000)


## Project Structure

```
.
├── docker-compose.yml
├── Dockerfile
├── package.json
├── prometheus.yml
└── src/
    ├── index.js
    ├── lib/
    │   └── index.js
    ├── middleware/
    │   └── index.js
    └── prometheus/
        └── index.js
```

## Setting up Grafana

1. Access Grafana at `http://localhost:3001`
2. Default login credentials:
   - Username: `admin`
   - Password: `admin`
3. Add Prometheus as a data source:
   - URL: `http://prometheus:9090`
   - Access: Browser

## Creating Dashboards

1. Import a new dashboard
2. Create panels for:
   - Request Duration
   - Total Requests
   - Active Requests
   - Error Rate

## Prometheus Configuration

The `prometheus.yml` file configures the metrics scraping:
```yaml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'prometheus-node-backend'
    static_configs:
      - targets: ['backend:3000']
        labels:
          group: 'backend'
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Troubleshooting

### Common Issues

1. **Metrics not showing up in Prometheus**
   - Check if the application is exposing metrics at `/metrics`
   - Verify Prometheus configuration
   - Check network connectivity between containers

2. **Grafana can't connect to Prometheus**
   - Verify Prometheus is running
   - Check data source configuration
   - Ensure network connectivity

3. **Container startup issues**
   - Check logs using `docker compose logs`
   - Verify port availability
   - Check environment variables

## Performance Optimization

- Configure appropriate scrape intervals
- Set up alert rules in Prometheus
- Use recording rules for frequently used queries
- Implement custom metrics for business-specific monitoring

## Security Considerations

- Secure metrics endpoint
- Use environment variables for sensitive data
- Implement authentication for Grafana
- Regular security updates

## Future Enhancements

- [ ] Add authentication to metrics endpoint
- [ ] Implement more custom metrics
- [ ] Add alerting rules
- [ ] Create default Grafana dashboards
- [ ] Add Kubernetes deployment configuration

## Support

For support, please open an issue in the GitHub repository.

## Acknowledgments

- Express.js team
- Prometheus team
- Grafana Labs## Project Structure

```
.
├── docker-compose.yml
├── Dockerfile
├── package.json
├── prometheus.yml
└── src/
    ├── index.js
    ├── lib/
    │   └── index.js
    ├── middleware/
    │   └── index.js
    └── prometheus/
        └── index.js
```

## Setting up Grafana

1. Access Grafana at `http://localhost:3001`
2. Default login credentials:
   - Username: `admin`
   - Password: `admin`
3. Add Prometheus as a data source:
   - URL: `http://prometheus:9090`
   - Access: Browser

## Creating Dashboards

1. Import a new dashboard
2. Create panels for:
   - Request Duration
   - Total Requests
   - Active Requests
   - Error Rate

## Prometheus Configuration

The `prometheus.yml` file configures the metrics scraping:
```yaml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'prometheus-node-backend'
    static_configs:
      - targets: ['backend:3000']
        labels:
          group: 'backend'
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Troubleshooting

### Common Issues

1. **Metrics not showing up in Prometheus**
   - Check if the application is exposing metrics at `/metrics`
   - Verify Prometheus configuration
   - Check network connectivity between containers

2. **Grafana can't connect to Prometheus**
   - Verify Prometheus is running
   - Check data source configuration
   - Ensure network connectivity

3. **Container startup issues**
   - Check logs using `docker compose logs`
   - Verify port availability
   - Check environment variables

## Performance Optimization

- Configure appropriate scrape intervals
- Set up alert rules in Prometheus
- Use recording rules for frequently used queries
- Implement custom metrics for business-specific monitoring

## Security Considerations

- Secure metrics endpoint
- Use environment variables for sensitive data
- Implement authentication for Grafana
- Regular security updates

## Future Enhancements

- [ ] Add authentication to metrics endpoint
- [ ] Implement more custom metrics
- [ ] Add alerting rules
- [ ] Create default Grafana dashboards
- [ ] Add Kubernetes deployment configuration

## Support

For support, please open an issue in the GitHub repository.

## Acknowledgments

- Express.js team
- Prometheus team
- Grafana Labs