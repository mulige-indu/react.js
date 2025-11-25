let InternalCss=()=>{
    let mystyle={
        color:"red",
        backgroundColor:"black"
    }
    let urstyle={
        border:"1px solid blue",
        textAlign:"center"
    }
    return <>
        <h1 style={{...mystyle,...urstyle}}>Internal CSS in React Js</h1>
    </>
}
export default InternalCss