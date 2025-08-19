const promClient = require('prom-client')



const requestDuration = new promClient.Histogram({
    name: 'request_duration_seconds', 
    help: "Duration of HTTP requests in seconds",
    labelNames: ['route', 'method'],
    buckets: [0.1, 0.2, 0.3, 0.6, 1, 1.5, 2, 5],
})


const requestCount = new promClient.Counter({
    name: 'total_requests', 
    help: "Total number of requests",
    labelNames: ['route', 'method'],
})

const activeRequests = new promClient.Gauge({
    name: 'active_requests', 
    help: "Current number of active requests",
    labelNames: ['route', 'method'],
})

module.exports = {
    requestDuration, 
    requestCount, 
    activeRequests
}