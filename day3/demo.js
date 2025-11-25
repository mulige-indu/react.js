// modules:It is line of code which we can export and import from one file to another file.

// types of modules 
// 1.Common Js modules(Nodejs)
// 2.Es6 modules

//Es6 Modules 
//types
//1.Named module
//2.Export default module

//Named modules: Whenever we are exporting the line of code with the help of name then we are calling it as named modules

// Export default module : whenever we are exporting the line of code with the help default export keywords.

// Note: In one js file only one default export will be there.
// export function sayHello(){
//     console.log("Hello people");
// }

// export let name="indu"

// export let user={
//     name:"raj",
//     ismarried:false,
//     age:30
// }

// export let skills=["HTML","CSS","Js"]
// import { sum } from "./app.js";
// function sayHello(){
//     console.log("Hello people");
// }

// let name="indu"

//  let user={
//     name:"raj",
//     ismarried:false,
//     age:30
// }

// let skills=["HTML","CSS","Js"]
// sum()
// export {sayHello,name,user,skills}

// export default function add() {
//     console.log(10+15);
// }

function sayHello(){
    console.log("Hello people");
}

let name="indu"

 let user={
    name:"raj",
    ismarried:false,
    age:30
}

let skills=["HTML","CSS","Js"]

export {sayHello,name,user,skills}