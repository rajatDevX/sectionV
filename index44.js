// function first(){
//     second();
//     console.log('first');
// }

// function second(){
//     console.log('second');
// }

// first();

// function infinite(){
//     infinite();
// }

// infinite();

// console.log("start");

// setTimeout(()=>{
//     console.log("setTimeout");
// },0);

// Promise.resolve().then(()=>{
//     console.log("Promise");
// });

// console.log("end");

setTimeout(() => {
  setTimeout(() => {
    setTimeout(() => {
      console.log("setTimeout");
    }, 1000);
  }, 1000);
}, 1000);
// setTimeout(() => {
//   console.log("setTimeout");
// }, 1000);
// setTimeout(() => {
//   console.log("setTimeout");
// }, 1000);
