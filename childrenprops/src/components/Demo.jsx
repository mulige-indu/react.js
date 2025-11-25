import Button from "./Button"
import Test from "./Test"

let Demo=()=>{
    return <>
        <h1>Demo component</h1>
        {/* <Test>Hello between the test components</Test> */}
        {/* <Test><h1>Hello from childre props</h1></Test> */}

        <Button>Login</Button>
        <Button>sign</Button>
        <Button>save</Button>
        <Button>reset</Button>
    </>
}
export default Demo