import { createRoot } from "react-dom/client";
import App from "./App";

let root=document.getElementById("root")

createRoot(root).render(
     <>
     <h1>Counter</h1>
     <App></App>
     </>
)
