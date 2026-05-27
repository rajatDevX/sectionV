function step1(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("step 1 completed");
        },1000)
    });
}


function step2(message){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(message+"=>step 2 completed");
        },1000);
    });
}

function step3(message){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(message+"=>step 3 completed");
        },1000);
    });
}

step1().then(result=>step2(result)).then(result=>step3(result)).then(finalResult=>console.log(finalResult)).catch(error=>{
    console.log(error);
});