//1 

let obj1={
    fruits:"mango",
    vegetable:"tamato",
}
Object.defineProperty(obj1,"greenveg",{
    value:"palak",
    writable:false,
    configurable:false
})
Object.defineProperty(obj1,"freashveg",{
    value:"chilli",
    writable:false,
    configurable:false
})
console.log(obj1);
 obj1.freashveg="beans"
console.log(obj1);
delete obj1.freashveg
console.log(obj1);
//2

let obj2={
    dog:"dogs",
    cat:"cats",
}
Object.defineProperty(obj2,"rat",{
    value:"rats",
    writable:false,
    configurable:false
})
Object.defineProperty(obj2,"frog",{
    value:"frogs",
    writable:false,
    configurable:false
})
console.log(obj2);
obj2.dog="dogss"
console.log(obj2);
delete obj2.rat
console.log(obj2);


let obj3={
    username:"sachin",
}

Object.defineProperties(obj3,{
    adharno:{
        value:2465346576,
        writable:false,
        configurable:false
    },
    ismarried:{
        value:true,
        writable:false,
        configurable:false
    }
})
console.log(obj3);

let obj4={
    username:"abc",
}

Object.defineProperties(obj4,{
    adharno:{
        value:3565432556,
        writable:false,
        configurable:false
    },
    ismarried:{
        value:false,
        writable:false,
        configurable:false
    }
})
console.log(obj4);

let arr1=[28,47,59,15,87]
let result1=arr1.reduce((acc,cvalue)=>{
    return acc+cvalue
},20) 

console.log(arr1);

let arr2=[28,47,59,15,87]
let result2=arr2.reduce((acc,cvalue)=>{
    return acc+cvalue
},) 

console.log(arr2);

let name=["indu","sachin","shiva","geetha","chandu","kittu"]
let result3=name.filter((ele)=>{
    return ele.charAt(1)=='h'
})
console.log(result3);

let num=[2,3,4,5,6,7,8,9,10,11,12,13]

let result4=num.filter((ele)=>{
    return ele%2!=0
})
console.log(result4);