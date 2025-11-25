import {createRoot} from "react-dom/client";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import MainContent from "./components/MainContent";
import { Fragment } from "react";

let root=document.getElementById("root")
createRoot(root).render(
    //  <div><NavBar></NavBar>
    //     <MainContent></MainContent>
    //     <Footer></Footer>
    //     </div>
    <Fragment>
        <NavBar></NavBar>
        <MainContent></MainContent>
        <Footer></Footer>
    </Fragment>
)