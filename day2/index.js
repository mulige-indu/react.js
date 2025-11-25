//Rest parameter 

function demo(a,b) {
    console.log(a+b);
    console.log(arguments[3]);
    console.log(a+b+arguments[0]+arguments[1]+arguments[2]);
}

//Note: arguments object is not present in Arrow function to overcome with this Rest parameter.

demo(10,35,50,55)

//Rest parameter: It will also use to pass the indefinite number of arguments.
//Note: Rest parameter should be the last parameter in list.
//mainlly it is used in arrow function.

//syntax: ...parameterName

let sum=(a,...args)=>{
    console.log(a);
    console.log(args); 
}
sum(10,20,30)

//Spread Operator:
//It allows us to spread the value from the array or objects

// Syntax: ... arrayname/objectname

let arr=[10,20,30,40,50]

console.log(arr);
console.log(...arr);

//merging the arrays

let arr1=[10,20,30,40,50]
let arr2=[100,200,300,400,500]
let newarr=[...arr1,...arr2]
console.log(newarr);

//copying the one array into another array

let arr3=["HTML","CSS","JS"]
let copiedarr=["Reactjs","Nodejs",...arr3]
console.log(copiedarr);


//Spread operator with object

let user={
    name:"Raj",
    age:30,
    ismarried:false
}
console.log({name:"vishal",...user,contact:9814353542});

let laptop={
    brand:"HP",
    model:"Pavillion",
    price:60000,
    ram:"16"
}

let mobile={
    company:"Samsung",
    modelofmobile:"s4",
    battery:"6000",
    cost:100000
}

let electronics={...laptop,...mobile}
console.log(electronics);

function sum1(a,b,c,d,e,f) {
    console.log(a+b+c+d+e+f);
}

let arr4=[10,20,30,40,50,60]
sum1(...arr4)

//syntax--1:

let demo1=()=>{

}

//syntax--2:

let demo2=(a,b)=>a+b;

let result=demo2(10,20)
console.log(result);

//syntax--3:

let demo3=a=>{
    console.log(a);
}

//syntax--4:

let demo4=_=>{
    console.log("If no parameters is there then you can use _ or $ ");
}
demo4()