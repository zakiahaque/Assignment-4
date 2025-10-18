//jodi 100ta kine tahole price 100 ,jodi 200kine tahole 90 kore ,ar jodi 200r beshi kine tahole 70kore


function discountPrice (quantity){
    if(quantity <= 100){
        const total = quantity*100;
        return total;
    }
    else if (quantity <=200){
        const total =quantity*90;
        return total;
    }
    else {
        const total =quantity*70;
        return total;
    }
}


const total = discountPrice(300)
console.log(total);