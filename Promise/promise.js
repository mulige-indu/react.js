//! promise: It is an object which will repersents the eventual completion or failure of an asynchrnous opertion

//? state :
//? 1. pending state
//? 2. fullfilled state
//? 3. Rejected state

//! syntax:
// new promise((res,rej)=>{

// })

//! Example:

let mypromise= new Promise((res,rej)=>{
    let network=Math.floor(Math.random()*10)
    console.log(network);
    setTimeout(()=>{
        if (network>5){
            res("Data fetched successfully")
        }else{
            rej("Failed to fetch the data")
        }
    },2000)
})
console.log(mypromise);
mypromise.then((data)=>{
    console.log(data);
}).catch((err)=>{
    console.log(err); 
})

let yourpromise=new Promise((res,rej)=>{
    let trip=Math.floor(Math.random()*10)
    setTimeout(()=>{
        if(trip>4){
            res("lets goo")
        }else{
            rej("jarey")
        }
    })
})
console.log(yourpromise);
yourpromise.then((data)=>{
    console.log(data);
}).catch((err)=>{
    console.log(err); 
})