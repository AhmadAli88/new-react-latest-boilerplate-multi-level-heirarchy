import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import PropTypes from "prop-types";
import { PATH } from "../../../config";
import { ParentComponentWithSideBar } from "../../genericComponents/ParentComponentWithSideBar";

function PrivateRoute({ children }) {
  const jwtToken = JSON.parse(localStorage.getItem("dummy_user"));
  console.log("jwtToken", jwtToken);

  // Get user role from Redux store
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const userRole = user?.role;

  console.log("User role:", userRole);

  if (jwtToken || isAuthenticated) {
    // If user role is 'client', render without sidebar and navbar
    if (userRole === "client") {
      return <>{children}</>;
    }

    // For all other roles, render with sidebar and navbar
    return <ParentComponentWithSideBar>{children}</ParentComponentWithSideBar>;
  } else {
    return <Navigate to={PATH.LOGIN} replace />;
  }
}
PrivateRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default PrivateRoute;
