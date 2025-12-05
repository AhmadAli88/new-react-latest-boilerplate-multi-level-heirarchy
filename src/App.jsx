import { Suspense } from "react";
import { BrowserRouter } from "react-router-dom";
import { RoterConfig } from "./routes/RoterConfig";

import "react-toastify/dist/ReactToastify.css";
import "./App.css";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

function App() {
  return (
    <>
      <Suspense fallback="loading...">
        <BrowserRouter>
          <RoterConfig />
        </BrowserRouter>
      </Suspense>
    </>
  );
}

export default App;
