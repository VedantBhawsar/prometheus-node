

const ignoreRoutes = ["/metrics"];

function ignoreRoutesHelper (req, res, next) {
    const route = req.url || req.path || req.route.path || req.baseUrl || "/";
    console.log(`Request received for route: ${req.url}`);
    if(route && ignoreRoutes.includes(route)) {
        return next();
    }

    return route; 
}


module.exports = {
    ignoreRoutesHelper
}