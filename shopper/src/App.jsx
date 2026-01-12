import { Route, Routes } from "react-router";

import Nav from "./UI/Nav";
import Footer from "./Footer";

import Signup from "./Signup";
import Login from "./pages/Login";
import Panel from "./panel";

import Catalog from "./Catalog";



import { ToastContainer } from "react-toastify";


function App() {


  return (
    <>
      <Nav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/laptops" element={<Catalog />} />
        <Route path="/laptops/:id" element={<LaptopDetail />} />
        <Route path="/panel" element={<Protect><Panel/></Protect>} />
      </Routes>
      
      <Footer />
        
      <ToastContainer position="bottom-right" />
    </>
  )
}

export default App