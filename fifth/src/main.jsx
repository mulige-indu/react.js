import { createRoot } from "react-dom/client";

let root = document.getElementById("root");

createRoot(root).render(
    <form action="ass">
        <label htmlFor="name">name</label><input type="text" name="" id="name" /><br />
        <label htmlFor="email">email</label><input type="email" name="" id="email" /><br />
        <label htmlFor="password">password</label><input type="password" name="" id="password" /><br />
        <label htmlFor="color">color</label><input type="color" name="" id="color" /><br />
        <label htmlFor="radio">radio</label><input type="radio" name="" id="radio" /><br />
        <label htmlFor="checkbox">checkbox</label><input type="checkbox" name="" id="checkbox" /><br />
        <label htmlFor="date"></label><input type="date" name="" id="date" /><br />
        <label htmlFor="file"></label><input type="file" name="" id="file" /><br />
        <label htmlFor="range">range</label><input type="range" name="" id="range" /><br />
        <label htmlFor="submit"></label><input type="submit" name="" id="submit" /><br />
    </form>
);