import { createRoot } from "react-dom/client";

let root = document.getElementById("root");

createRoot(root).render(
    <div>
        <nav><h1>nav</h1></nav>
        <header><h1>header</h1></header>
        <main><h1>main</h1></main>
        <section><h1>section</h1></section>
        <aside><h1>aside</h1></aside>
        <article><h1>article</h1></article>
        <figure><h1>figure</h1></figure>
        <figcaption><h1>figcaption</h1></figcaption>
        <details><summary><h1>summary</h1></summary></details>
        <footer><h1>footer</h1></footer>
        {/* h,d,a,m,n,s,t,a,f,f  */}
    </div>
);