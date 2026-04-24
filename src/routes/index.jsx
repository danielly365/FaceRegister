import { Route, Routes } from "react-router-dom";
import Login from "../pages/login";
import Register from "../pages/register";
import Camera from "../pages/camera/Index";

const AppRoutes = () => {
  return (
    <>
      <Routes>
          <Route path="/" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/camera" element={<Camera/>} />
      </Routes>
      {/* <Menu/> */}
    </>
  )
}

export default AppRoutes;