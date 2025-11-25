import AI from "./components/AI"
import Cs from "./components/Cs"
import Db from "./components/Db"
import Dev from "./components/Dev"
import Gfg from "./components/Gfg"
import Greeks from "./components/greeks"
import Interv from "./components/Interv"
import Prog from "./components/prog"
import Tuto from "./components/Tuto"

let App=()=>{
  return<>
    <Greeks></Greeks>
    <AI></AI>
    <Prog></Prog>
    <Interv></Interv>
    <Cs></Cs>
    <Db></Db>
    <Dev></Dev>
    <Tuto></Tuto>
    <Gfg></Gfg>
  </>
}
export default App