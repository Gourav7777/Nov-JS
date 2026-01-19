// let p = new Promise(function(res,rej){

//     // rej("gift not received ")
//     //    res("gift")
// })
// console.log(p);

// p
// .then(function(data){

//     console.log(data)
// })
// .catch(function(err){

//      console.log(err);

// })
// .finally(()=>{
//     console.log("I will run always")
// })

// let step1 = function boilWater() {
//   console.log("Water starts boiling");

//   return new Promise((res, rej) => {
//     setTimeout(() => {
//       console.log("hotwater is ready");
//       res("hotwater");
//     }, 4000);
//   });
// };

// let step2 = function prepareTea(hotwater) {
//   console.log(`we got ${hotwater} and started preparing tea`);
//   return new Promise((res, rej) => {
//     setTimeout(() => {
//     //   console.log("Tea is ready");

//     //   res("tea");

//     rej("Gas finished in between")
//     }, 3000);
//   });
// };


// let step3 = function serveTea(tea){

//      console.log(`we got ${tea} and ready to be served`);
//    return new Promise((res, rej) => {
//     setTimeout(() => {
      
//       res("tea is served");
//     }, 3000);
//   });
// }

// step1()
//   .then(function (hotwater) {
    

//     return step2(hotwater);
//   })

//   .then((tea) => {
   

//     return step3(tea)
    
//   })

//   .then((data)=>{
//     console.log(data);
    
//   })

//   .catch((err)=>{
//     console.log(err)
//   })
