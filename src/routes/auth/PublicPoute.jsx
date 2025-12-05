function PublicRoute({ children }) {
  const jwtToken = JSON.parse(localStorage.getItem("dummy_user"));
  console.log("PjwtToken", jwtToken)
  if (jwtToken) {
    return (window.location.href = "/");
  } else {
    return (
      <>
        {jwtToken ? <LoaderPageWithoutBG /> : null}
        {children}
      </>
    );
  }
}

export default PublicRoute;
