// routeLogger.js

const logRoutes = (app) => {
    const routes = new Set(); // Use a Set to track unique routes

    app._router.stack.forEach((middleware) => {
        if(middleware.route) { // Routes registered directly on the app
            const methods = Object.keys(middleware.route.methods).join(', ').toUpperCase();
            const path = middleware.route.path;
            routes.add(`${methods} ${path}`);
        } else if(middleware.name === 'router') { // Routes added through routers
            middleware.handle.stack.forEach((handler) => {
                if(handler.route) {
                    const methods = Object.keys(handler.route.methods).join(', ').toUpperCase();
                    const path = handler.route.path;
                    routes.add(`${methods} ${path}`);
                }
            });
        }
    });

    // Log all routes in the console without duplicates
    console.log('\nAvailable API Endpoints:');
    routes.forEach((route) => {
        const [methods, path] = route.split(' ');
        console.log(`   ${methods} | http://localhost:${process.env.PORT || 3000}${path}`);
    });
    console.log('\n');
}

module.exports = logRoutes;
