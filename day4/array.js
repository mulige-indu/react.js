let arr=[2,4,6,8,10]; // [4,16,36,64,100]

//Map(callback):Calls a defined callback function on each element of an array , and returns an array that contains the results.

let result=arr.map((ele)=>{
    return ele*ele
})

console.log(result);

let arr1=[4,16,64,81,121,144,169]

// let result1=arr1.map((ele)=>{
//     return ele**0.5
// })

// console.log(result1);

let result1=arr1.map((ele)=>{
    return Math.sqrt(ele)
})

console.log(result1);

// filter():returns the elements of an array that meet the condition specified in a callback function.

let num=[2,3,4,5,6,7,8,9,10,11,12,13]

let result2=num.filter((ele)=>{
    return ele%2==0
})
console.log(result2);

let fruits=["Orange","apple","banana","Mango","Kiwi","Grapes"]

// let result3=fruits.filter((ele)=>{
//     return ele[1]=='a'
// })
// console.log(result3);


let result3=fruits.filter((ele)=>{
    return ele.charAt(1)=='a'
})
console.log(result3);

// reduce(callback,initial value):calls the specified callback function for all the elements in an array. The return value of the callback 
//                                 function is the accumulated result, and is provided as an argument in the next call to the callback function.


// let arr2=[10,20,30,40,50,60]
// let result4=arr2.reduce((acc,cvalue)=>{
//     return acc+cvalue
// }) 

// console.log(result4);210
let arr2=[10,20,30,40,50,60]
let result4=arr2.reduce((acc,cvalue)=>{
    return acc+cvalue
},20) 

console.log(result4);//230

let obj={
    username:"raj",
    ismarried:false,
    age:30
}
// defineproperty(objname,"keyname",{
//  value:"",
//  writable:false,  // it will specify that can we modify or not .
//  configurable:false, //it will specify that can we delete or not
//  enumarable:false  //it will specify will it take part iteration or not
//}):

Object.defineProperty(obj,"adharno",{
    value:8245018470,
    writable:false,
    configurable:false
})

console.log(obj);

// obj.adharno=7359847246
// console.log(obj);
// delete obj.adharno
// console.log(obj);
 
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
 obj.freashveg="beans"
console.log(obj1);
delete obj.freashveg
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
obj.dog="dogss"
console.log(obj2);
delete obj.rat
console.log(obj2);
//3

let obj3={
    indu:"sachin",
    geetha:"shiva",
}
Object.defineProperty(obj3,"ammu",{
    value:"rama",
    writable:false,
    configurable:false
})
Object.defineProperty(obj3,"swaroopa",{
    value:"ekanth",
    writable:false,
    configurable:false
})
console.log(obj3);
obj.indu="sachinsai"  
console.log(obj3);
delete obj.indu
console.log(obj3);

//4

let obj4={
    bottle:"cap",
    hand:"key",
}
Object.defineProperty(obj4,"book",{
    value:"pen",
    writable:false,
    configurable:false
})
Object.defineProperty(obj4,"bike",{
    value:"road",
    writable:false,
    configurable:false
})
console.log(obj4);
obj.neck="lace"
console.log(obj4);
delete obj.neck
console.log(obj4);

//5

let obj5={
    sun:"light",
    night:"set",
}
Object.defineProperty(obj5,"evening",{
    value:"raise",
    writable:false,
    configurable:true
})
Object.defineProperty(obj5,"moon",{
    value:"light",
    writable:false,
    configurable:false
})
console.log(obj5);
obj.night="stars"
console.log(obj5);
delete obj.evening
console.log(obj5);

//defineproperties()

let obj6={
    username:"indu",
}

Object.defineProperties(obj6,{
    adharno:{
        value:12543432556,
        writable:false,
        configurable:false
    },
    ismarried:{
        value:true,
        writable:false,
        configurable:false
    }
})
console.log(obj6);

let obj7={
    username:"sachin",
}

Object.defineProperties(obj7,{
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
console.log(obj7);

let obj8={
    username:"abc",
}

Object.defineProperties(obj8,{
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
console.log(obj8);