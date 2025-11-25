import { createRoot } from "react-dom/client";

// createRoot lets you create a root to display React components inside a browser DOM node.

let root = document.getElementById("root");

let ename="raj";
let num1=20
let num2=25
let islogged=false;
let greeting=()=>"hello people"
createRoot(root).render(
  // <H1>Hello World</H1>
  // <input type="text" name="" id="" >
  // <h1 class='c'>hello</h1>
  // <label for=""></label>
  // <h1>sdf</h1>
  // <h2>fsgsf</h2>`
  <div>
    <h1>{ename}</h1>
    <h1>{num1+num2}</h1>
    <h2>{islogged?"welcome":"please login"}</h2>
    <h2>{greeting()}</h2>
  </div>
  

 
);
