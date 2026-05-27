function fast() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("this will run after 3 seconds");
    }, 3000);
  });
}

function slow() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("this will run after 2 seconds");
    }, 2000);
  });
}
Promise.race([fast(), slow()]).then((result) => {
  console.log(result);
});
Promise.all([fast(), slow()]).then((result) => {
  console.log(result);
});
