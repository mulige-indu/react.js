//! class:javascript classes are syntactic sugar over the prototype-based inheritance model.
// todo: syntax

//? class is keyword

// class ClassName{
// members of class
// 1.constructor()
// 2.static variables
// 3.non-static variables
// 4.static methods
// 5.non-static methods
// }

// constructor:
// the constructor() method is a special method within a class that is automatically called when an object is created using the new keyword.
// it initializes the objects properties
// class demo{
//     constructor(){
//         console.log("hello constructor");
//     }
     // static variable
//     static ismarried=true;
     //non-static variable
//     salary=200000;
     // static method
//     static sayhi(){
//         console.log("hi anglepriya");
//     }
     // non-static method
//     sayHello(){
//         console.log("Hello koi koi");
//     }
// }
 //! accessing the static variable
// console.log(demo.ismarried);

 //! calling the static method
// demo.sayhi()

 //! if you want to call/access the nonstatic member of class create an instance of class

// let d1=new demo();
// d1.sayHello()
// console.log(d1.salary);

//?  1
// class employee{
//     constructor(){
//         console.log("hello employee");
//     }
//     static name="indu"
//     age=22
//     static salary(){
//         console.log("239874");
//     }
//     company(){
//         console.log("hcl");
//     }
// }
// console.log(employee.name);
// employee.salary()
// let e=new employee();
// console.log(e.age);
// e.company()


//? 2
// class student{
//     constructor(){
//         console.log("hello student");
//     }
//     static name="sachin"
//     age=25
//     static phone(){
//         console.log("7698137878");
//     }
//     college(){
//         console.log("Biet");
//     }
// }
// console.log(student.name);
// student.phone()
// let s=new student()
// console.log(s.age);
// s.college()

//? 3
// class family{
//     constructor(){
//         console.log("hello family");
//     }
//     static fname="shiva"
//     mname="geetha"
//     static fsis(){
//         console.log("chandu");
//     }
//     ssis(){
//         console.log("kittu");
//     }
// }
// console.log(family.fname);
// family.fsis()
// let f=new family()
// console.log(f.mname);
// f.ssis()

//? 4
class God{
    constructor(){
        console.log("panduranga");
    }
    static vykuntamu="laxmiNarayana"
    kaylasham="shivaparavathi"
    static BS(){
        console.log("brahamsaraswati");
    }
    bulok(){
        console.log("radhakrishna");
    }
}
console.log(God.vykuntamu);
God.BS()
let g=new God()
console.log(g.kaylasham);
g.bulok()