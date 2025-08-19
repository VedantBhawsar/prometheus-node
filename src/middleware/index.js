const {
  requestDuration,
  requestCount,
  activeRequests,
} = require("../prometheus");


const ignoreRoutes = ["/metrics"];

const requestDurationMiddleware = (req, res, next) => {
  const route =  req.url || req.path || req.route.path || req.baseUrl || "/";
  if(route && ignoreRoutes.includes(route)) {
    return next();
  }
  const startTime = Date.now();

  res.on("finish", () => {
    const endTime = Date.now();
    const duration = endTime - startTime;
    console.log(`Request took ${duration} milliseconds`);

    requestDuration.labels(route, req.method).observe(duration);
  });

  next();
};

const requestCountMiddleware = (req, res, next) => {
  const route =  req.url || req.path || req.route.path || req.baseUrl || "/";
  if(route && ignoreRoutes.includes(route)) {
    return next();
  }
  const method = req.method;

  requestCount.labels(route, method).inc();
  next();
};

const activeRequestsMiddleware = (req, res, next) => {
  const route =  req.url || req.path || req.route.path || req.baseUrl || "/";
  if(route && ignoreRoutes.includes(route)) {
    return next();
  }
  activeRequests.labels(route, req.method).inc();

  res.on("finish", () => {
    console.log(`Request completed for route: ${route}`);
    activeRequests.labels(route, req.method).dec();
  });
  next();
};

module.exports = {
  requestDurationMiddleware,
  requestCountMiddleware,
  activeRequestsMiddleware
};
