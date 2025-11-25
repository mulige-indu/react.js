import { createRoot } from "react-dom/client";
import App from "./components/App";

let root=document.getElementById("root")

createRoot(root).render(
     <>
     <h1>this is state</h1>
     <App></App>
     </>
)
