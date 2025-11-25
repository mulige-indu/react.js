import { createRoot } from "react-dom/client";

let root = document.getElementById("root");

createRoot(root).render(
<table border="2px solid" height="200px" width="200px">
      <tr>
          <td>1</td>
          <td>2</td>
      </tr>
      <tr>
          <td>3</td>
          <td>4</td>
      </tr>
  </table>
);