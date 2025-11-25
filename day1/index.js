//! Destructuring:Extracting the properties of an objects or elements of an arry with the help of distint variable
// Array Destructuring: It is the process of extracting the elements of an array with the help of distint variables.

//syntax:
//var_Declartion []=arr_refernce_variable

// let arr=[10,20,30,40,50]
// // let [a,b,c,d,e]=arr
// let [a,,,d,e]=arr
// console.log(a);
// console.log(d);

// let arr=[10,20,30,40,["HTML","CSS","JS"]]
// console.log(arr[4][1]);

// let [a,b,c,d,[e,f,g]]=arr
// console.log(f);

// let [a,b,c,d,e]=arr
// console.log(e);

// let [x,y,z]=e
// console.log(y);

//object destructuring:
//it is process of extracing the values of an object with the help of key

//syntax: var_Decalration {}=obj_refernce_vriable

// let user={
//     username:"Raj",
//     age:30,
//     ismarried:false
// }

// let {username,age,ismarried}=user

// console.log(username);
// console.log(age);
// console.log(ismarried);

// let user={
//     name:"Raj",
//     age:30,
//     ismarried:false,
//     address:{
//         name:"xyz",
//         street:"punjagutta",
//         city:"hyderbad",
//         contact:[7675900428,6281176038],
//         state:"TG"
//     }
// }

//note: If the in a object outer object having the same key name and inner object is also having same key name then use alias name by giving (:).
// let {name,ismarried,address:{name:username,street,city,state,contact:[s,f]}}=user

// console.log(name);
// console.log(ismarried);

// console.log(street);
// console.log(state);
// console.log(username);

// console.log(s);
// console.log(f);

// let arr=[{age:30},{ismarried:false},["HtML","CSS","JS"],null,undefined,function () {
//     console.log("hello fellow");
// }]

// let [{age},{ismarried},[a,b,c],d,e,f]=arr

// console.log(age);
// console.log(ismarried);
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);
// console.log(e);
// f()

//whenever we are storing the function inside the key of an object is known as method

// let user={
//     username:"raj",
//     age:30,
//     sayHello:function () {
//         console.log("Hello World");
//     },
//     sayBye(){
//         console.log("say Bye");
//     }
// }

// user.sayHello()
// user.sayBye()  //!Es6

let a=10;
{
    var b=20;
}
console.log(a);
console.log(b);
console.log(window);

//if we declare a variable with let or cont then it is stored in script scope
//var is stored in windows