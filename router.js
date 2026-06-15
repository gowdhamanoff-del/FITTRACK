export class Router {

```
constructor() {

    this.routes = {};

}

/*
==========================
REGISTER ROUTE
==========================
*/

add(routeName, callback) {

    this.routes[routeName] =
        callback;

}

/*
==========================
NAVIGATE
==========================
*/

navigate(routeName) {

    if (
        this.routes[routeName]
    ) {

        this.routes[routeName]();

    } else {

        console.error(
            `Route '${routeName}' not found`
        );

    }

}

/*
==========================
START ROUTER
==========================
*/

start(defaultRoute) {

    this.navigate(
        defaultRoute
    );

}
```

}

