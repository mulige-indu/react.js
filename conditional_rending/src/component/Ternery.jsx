const Ternery = () => {
    let age=Number(prompt("Enter your age"));
  return <>
    {
        age>18?<h1>you are eligiable for voting</h1>:<h1>you are not eligiable for voting</h1>
    }
  </>
}

export default Ternery