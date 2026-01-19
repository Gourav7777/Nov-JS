// console.log("Playing");

// setTimeout(function () {
//   console.log("Stopped playing");
// }, 2000);

// console.log("Resting");

// console.log("Playing");

// setTimeout(function () {
//   console.log("I am don1");
// }, 0);

// setTimeout(function () {
//   console.log("I am don2");
// }, 5000);

// console.log("Resting");

// console.dir(Date);

// Repeat

// let iddd = setInterval(function(){

//     console.log("Interval is running")
// },1000)

// setTimeout(()=>{

//     clearInterval(iddd)
// },5000)

function boilWater(fun) {
  console.log("Water starts boiling");
  setTimeout(() => {
    fun("hotwater");
  }, 5000);
}

function preparetea(hotwater, fun) {
  console.log(`We got ${hotwater}`);

  console.log("Tea starts preparing");
  setTimeout(() => {
    fun("tea");
  }, 4000);
}

function serveTea(tea) {
  console.log(`We got ${tea} and ready to be served`);

  setTimeout(() => {
    console.log("Tea is served you can enjoy your Tea");
  }, 2000);
}

boilWater(function (hotwater) {
  preparetea(hotwater, function (tea) {
    serveTea(tea);
  });
});
