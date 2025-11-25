let arr=[10,20,30,40,50]
let [a,b,c,d,e]=arr
console.log(a);
console.log(b);
console.log(c);
console.log(d);
console.log(e);

let arr1=[null,undefined,10.5]
let [f,g,h,]=arr1
console.log(f);
console.log(g);
console.log(h);

let user={
    name:"indu",
    age:22
}
let {name,age}=user
console.log(name);
console.log(age);

let user1={
    name1:"sachin",
    age1:25
}
let {name1,age1}=user1
console.log(name1);
console.log(age1);

let arr3=[23,54,["html","css","js"],"indu"]
let [i,j,[k,l,m],n]=arr3
console.log(i);
console.log(j);
console.log(k);
console.log(l);
console.log(m);
console.log(n);

let user3={
    name2:"xyz",
    id:2,
    address:{
        state:"TG",
        city:"hyd"
    }
}
let {name2,id,address:{state,city}}=user3
console.log(name2);
console.log(id);
console.log(state);
console.log(city);

let user4={
        username:"indu",
        age() {
            console.log("22");
        }
    }
user4.age()

let user6={
    username:"sachin",
        age() {
            console.log("25");
        }
}
user6.age()

let user7={
    username:"geetha",
        age() {
            console.log("35");
        }
}
user7.age()

let user8={
    username:"shiva",
        age() {
            console.log("48");
        }
}
user8.age()