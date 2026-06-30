console.log("welcom to app");

setTimeout(()=> {
console.log("order received");

setTimeout(()=> {
console.log("order is being prepared");

setTimeout (()=> {
console.log("order is ready to delivery");

setTimeout (()=> {
console.log("order completed");

 setTimeout(() => {
                    console.log("Rating....");

for (let i = 1; i <= 5; i++) {
    setTimeout(() => {
        console.log(i);
    }, i * 200);
}
                },1000);
                },1000);
            },1000);
        },1000);
    },1000);
