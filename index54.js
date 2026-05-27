function payment() {
  return new Promise((resolve, reject) => {
    let balance = 100;
    setTimeout(() => {
      if (balance >= 200) {
        resolve("payment is successful ✅");
      } else {
        reject("payment has been declined ❌");
      }
    }, 2000);
  });
}
async function finalPayment() {
  try {
    const finalMessage = await payment();
    console.log(finalMessage);
  } catch (error) {
    console.log(error);
  }
}
