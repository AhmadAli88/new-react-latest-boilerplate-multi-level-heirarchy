import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { WEB_PAGES } from "./webPages";
import { PATH } from "../../config";
import PublicRoute from "./auth/PublicPoute";
import PrivateRoute from "./auth/PrivateRoute";
import { INITIAL_VALUE } from "./DataRouteConfig";

console.log("INITIAL_VALUE", INITIAL_VALUE);

export const RoterConfig = () => {
  return (
    <div>
      <Routes>
        {/* <Route path="/" element={<Navigate to={PATH.LOGIN} replace />} /> */}
        {INITIAL_VALUE?.map((item, index) => (
          <React.Fragment key={index}>
            {item?.route === "PublicRoute" ? (
              <Route
                path={item?.path}
                element={<PublicRoute>{item?.page}</PublicRoute>}
              />
            ) : (
              <Route
                path={item?.path}
                element={<PrivateRoute>{item?.page}</PrivateRoute>}
              />
            )}
          </React.Fragment>
        ))}
        {/* fallback 404 page */}
        <Route path={PATH.NOPAGE} element={<WEB_PAGES.NOPAGE />} />
      </Routes>
    </div>
  );
};
