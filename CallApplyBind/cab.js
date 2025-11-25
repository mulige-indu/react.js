//! call():Calls a method of an object, substituting another object for the current object.

// syntax :call()
//? thisArg — The object to be used as the current object.

//? args — A list of arguments to be passed to the method.
let user={
    username:"indu",
    age:22,
    ismarried:true
}
function demo(a,b){
    console.log(this);
    console.log(a+b);
    console.log(this.age);
    console.log(this.ismarried);
}

let result=demo.bind(user)  // it will return new function
console.log(result);
result(10,20)
result(50,40)


let employee={
    ename:"indu",
    eid:1
}
function demo1(a,b){
    console.log(this);
    console.log(a-b);
    
}
demo1.call(employee,12,67)
demo1.apply(employee,[9,8])
demo1.bind(employee,8,6)

let student={
    sname:"indu",
    sid:2
}
function demo2(){
    console.log(this);
}
demo1.call(student)
demo1.apply(student)
demo1.bind(student)
// demo.call(user,10,20)  //! it will point to the user object
// demo() //! it will point to the window object

//! apply():

//? the specified array for the arguments of the function.

// demo.apply(user,[40,30])//! it will point to the user object
// demo()//! it will point to the window object


// let deposit=document.getElementById("deposit")
// let withdraw=document.getElementById("withdraw")
// let input=document.getElementById("input")
// let camount=200;
// deposit.addEventListener("click",()=>{
//     let amount=input+camount
//     document.writeln(amount)
//     console.log(amount);
// });

// withdraw.addEventListener("click",()=>{
//     let amount=input-camount
//     document.writeln(amount)
//     console.log(amount);
// })

// let account={
//     balance:1000,
//     deposit(amount){
//         this.balance=this.balance+amount
//     },
//     withdraw(amount){
//         this.balance=this.amount
//     },
//     checkbalance(amount){
//         console.log(this.balance);
//     }
// }