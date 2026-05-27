function first() {
  return new Promise((resolve, reject) => {
     let dataBase=true;
    if (dataBase) {
      setTimeout(() => {
        resolve("step 1 complete");
      }, 1000);
    }
    else{
      reject("step 1 fail");
    }
  });
}
function second(message) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(message + "=> step 2 complete");
    }, 1000);
  });
}
function third(message) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(message + "=> step 3 complete");
    }, 1000);
  });
}
first()
  .then((message) => second(message))
  .then((message) => third(message))
  .then((message) => {
    console.log("final message: " + message);
  })
  .catch((error) => {
    console.log(error);
  });
