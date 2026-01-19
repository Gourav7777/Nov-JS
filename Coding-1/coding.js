



// let obj = {

//     namee:"Harry",
//     age:30,
//     eligible:true,
//     fun:function(){
//         console.log("I am method");
        
//     },

//     x:{
//         print:function(){
//             return "I am printing"
//         }
//     }

// }

// console.log(obj.x.print())
// obj.fun()
// console.log(obj);

// console.log(obj.namee);

// console.log(obj.fun);



// let obj = {
//     namee:"Himanshu",
//     age:23,
//     k:30
// }

// console.log(obj["namee"])

// console.log(obj.namee)
// for(let k in obj){


//     console.log(k);
    
//     // console.log(obj.k);

//     // console.log(obj[k]);
    
    
// }


// let arr = [1,2,3,4,5]

// for (let item of arr){


//     console.log(item);
    
// }

let arr =  ["apple", "banana", "apple"]


let obj={}

for(let item of arr){

    if(obj[item]){
        obj[item]++
    }

    else{
        obj[item]=1
    }
}


console.log(obj)