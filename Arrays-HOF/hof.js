
// let arr = [10,20,31, 51]

// let returned = arr.find(function(el){

//     // console.log(el);

//     return el%2 == 0
    
// })


// Map method returns you new array of same size

// let returned = arr.map(function(el,index,arrr){

//     console.log(i,x);
    
//     return el*el
    
// })


// let returned = arr.filter(function(el){

//     return el%2 == 0
    
// })


// let returned = arr.forEach(function(el,i,arr){

//     console.log(el+i);
    
    
// })


// let arr = [11,21,31, 50]

// let returned = arr.some(function(el){

//     console.log(el);
    
//     return el%2 == 0
    
// })



// let returned = arr.every(function(el){

//     console.log(el);
    
//     return el%2 != 0
    
// })


// let arr = [11,21,31, 50]

// let sum =0
// Reduce method returns you single value

// let returned =  arr.reduce(function(a,curr){


//     sum = sum+curr
//      acc.push(sum)
//      return acc
// },[])



// console.log(returned);


let arr = [1,2,3,3,3,4,4,5]

let output = arr.reduce(function(acc,curr){

       if(!acc.includes(curr)){

          acc.push(curr)
       }
       return acc
},[])

console.log(arr);

console.log(output);


