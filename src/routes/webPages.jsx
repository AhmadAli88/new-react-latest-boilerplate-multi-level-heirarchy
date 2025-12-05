import React from "react";

const HomePage = React.lazy(() => import("../modules/website/pages/homePage"));
const Login = React.lazy(() => import("../modules/website/pages/login/login"))
const WEB_PAGES = {
    HOMEPAGE: HomePage,
    LOGIN: Login
};
export { WEB_PAGES };
