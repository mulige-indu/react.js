let Voting=()=>{
   let age=Number(prompt("Enter Your age"));

   if(age>18){
    return<>
        <h1>You are eligible for voting</h1>
    </>
   }else{
    return<>
        <h1>Not eligible for voting</h1>
    </>
   }

   
}
export default Voting