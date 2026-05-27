function orderFood() {
  return new Promise((resolve, reject) => {
    let resturantOpen = false;
    if (resturantOpen) {
      setTimeout(() => {
        resolve("your food is ready 🍕");
      }, 3000);
    } else {
      reject("Sorry ! resturant is closed we can not serve the food 😞");
    }
  });
}

orderFood().then((message)=>console.log(message)).catch(error=>console.log(error));
