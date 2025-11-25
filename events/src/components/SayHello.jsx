const SayHello = () => {
    let greeting=()=>{
        console.log("welcome to hyd");
    }
  return<>
    <h1>SayHello</h1>
    <button onClick={greeting}>Click Me</button><br /> <br />
    <div onDoubleClick={greeting}>double click</div>
  </>
}

export default SayHello