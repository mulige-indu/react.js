import { Component, Fragment } from "react";

class Demo extends Component{
    constructor(){
        super()
        this.state={
            count:0,
            username:"indu",
            skills:["html","css","javascript"]
        }
        console.log(this.state.count); 
    }
    increament=()=>{
        console.log(this.state.count);
        this.setState({count:this.state.count+1})
    }
    decrement=()=>{
        console.log(this.state.count);
        this.setState({count:this.state.count-1})
    }
    reset=()=>{
        console.log(this.state.count);
        this.setState({ count:0})
    }
    dispalyNickName=()=>{
        this.setState({username:"sachin"})
    }
    render(){
        return <>
            <h1>Hello from demo</h1>
            <h2>{this.state.count}</h2>
            <h1>{this.state.username}</h1>
            <button onClick={this.increament}>Increament</button>
            <button onClick={this.decrement}>Decrement</button>
            <button onClick={this.reset}>Reset</button>
            <button onClick={this.dispalyNickName}>dispalyNickName</button>
            {
                this.state.skills.map((ele,index)=>{
                    return <Fragment key={index}><h1>{ele}</h1></Fragment>
                })
            }
        </>
    }
}
export default Demo