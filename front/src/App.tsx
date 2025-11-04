import { Routes, Route } from "react-router";
import "./index.css";
import Home from "./pages/Home";

const App = () => {
  return (
    <>
      <div className="w-screen h-screen bg-red"></div>

      <Routes>
        <Route path="/home" element={<Home />} />
      </Routes>
      <div> Home </div>
    </>

  );
};

export default App;
