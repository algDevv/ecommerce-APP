import { Routes, Route } from "react-router";
import "./index.css";
import Home from "./pages/Home";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/home" element={<Home />} />
      </Routes>
    </>
  );
};

export default App;
