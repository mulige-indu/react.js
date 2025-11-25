//Spread operator

//By using array
//1
let arr=["html","css","js"]
console.log(...arr);

//2
let arr1=["indu",null,10,undefined,10.5]
console.log(...arr1);

//by using object
//1
let arr2={
    name:"indu",
    age:22
}
console.log({...arr2});

//2
let arr3={
    name:"sachin",
    age:25
}
console.log({...arr3});

//rest parameter
//1
let arr4=(a,b,...args)=>{
    console.log(a);
    console.log(b);
    console.log(args);
}
arr4(10,20,30,40,50,60)

//2
let arr5=(...arg)=>{
    console.log(arg);
}
arr5(43,45,76,7896,56,356,31)

//3
let arr6=(...arr6)=>{
    let k=0;
    for (let i of arr6) {
        k=i+k
    }
     console.log(k);
}
arr6(10,20,30,40,50,10)