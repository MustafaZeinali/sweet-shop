import { Outlet } from "react-router-dom";
import Header from "./components/header/Header.jsx";
import Footer from "./components/footer/Footer.jsx";
const Root = ()=>(
    <div className="root-container">
        <Header/>
        <main className="root-main-content">
        <Outlet/>
        </main>
        <Footer/>
    </div>
)
export default Root;