import { BrowserRouter, Route, Routes } from "react-router-dom";
import PageHome from "./components/Layout/PageHome";
import LoginPage from "./components/modules/Login/Lofin";
function App() {
 
  return(
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PageHome/>}/>
        <Route path="/login" element={<LoginPage/>}/>
      </Routes>
    </BrowserRouter>
    </>
  ) 
}

export default App;
