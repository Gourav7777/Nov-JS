// function abc(){

// }

// console.log(abc())

// function def(){

// }

// console.log(new def());

// async function abc(){

//     // return 10
// }

// async function abc(){

//     return 10
// }

// async function abc(){

//     return new Promise((res,rej)=>{

//         //   res("10")
//     })
// }

// console.log(abc())

console.log(10);

console.log(20);

async function abc() {

    console.log(60)
  let data = await fetch("https://jsonplaceholder.typicode.com/todos");

  console.log("data", data);

  console.log(70)
}

console.log(30);

abc();

console.log(50);
