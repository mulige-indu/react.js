const Else_IF = () => {
   let age=Number(prompt("Enter Your age"));

   if(age>18){
    return<>
        <h1>You are eligible for voting</h1>
    </>
   }else if(age==18){
    return<>
   < h1>You eligible for voting</h1>
    </>
   }
   else{
    return<>
        < h1>You are not eligible for voting</h1>
    </>
   }

}
export default Else_IF