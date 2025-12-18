import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Intraction from "./components/Intraction";
import Function_Process from "./components/Function_Process";


const App =()=>{
  return(
    <>
    <header>
    <Navbar/>
    </header>
   
   
   <main>
      <Routes>
          <Route path="/" element={<Home/>} ></Route>
          <Route path="Intract" element={<Intraction/>}></Route>
          <Route path="Function_Process" element={<Function_Process/>}></Route>
      </Routes>

   </main>
    </>
  )
}
export default App;