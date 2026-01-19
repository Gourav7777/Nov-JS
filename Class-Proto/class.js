
class Person{

   constructor(n,h){
        

      this.naame = n,
      this.hobby= h
    }

    greet(){
      console.log("I am greeted");
      
    }
}

let p1 = new Person("Garry", "Cricket")
console.log(p1,"person-1");


let p2 = new Person("gourav", "Teaching")

console.log(p2);



class Student extends Person{


    constructor(n,h,r){
      super(n)

      this.roll = r
    }

      // constructor(n,h,r){

      //   super(n,h)
      //   this.roll = r
      // }
}


let s1 = new Student("Harry", "Coding" , 10)
let s2 = new Student("Jerry", "Comedian", 20)


console.log(s1, s2);











// console.log("Constructor below")


// function Student(n,h){

//       this.naame = n,
//       this.hobby= h
//       this.greet = function(x){
//         console.log("I am greeted",x);
        
//       }
// }


// let s1 = new Student("Garry", "Cricket")

// let s2 = new Student("gourav", "Teaching")



// console.log(s1);



// console.log(s2);




//  Prototypes


// let obj = {
//   a:10,
//   fun:function(){
//     console.log("i AM FUN");
    
//   }
// }

// console.log(obj.a);
// console.log(obj.b);

// console.log(obj)
// obj.fun() // "log"

// obj.toString() // "error"
// obj.x() // "erro"

// obj.y() // error


// let arr = [1,2,3]

// console.log(arr);


// console.log(Object.getPrototypeOf(obj));

// console.log(Object.getPrototypeOf(Object));



