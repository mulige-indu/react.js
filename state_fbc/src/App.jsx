import { Component } from "react";
import Counter from "./components/Counter";
import Demo from "./components/Demo";


class App extends Component{
    render(){
        return<>
            <Counter></Counter>
            <Demo></Demo>
        </>
    }
}
export default App