let Test=(props)=>{
        console.log(props.children);
        return <>
            <h1>Test Component</h1>
            {
                props.children
            }
        </>
}
export default Test