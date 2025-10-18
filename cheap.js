
// const prices = [65, 66, 68, 72, 78, 60, 65, 66, 110];

// function getMin(numbers) {
//   let min = numbers[0];
//   for (const number of numbers) {
//     if (number < min) {
//       min = number;
//     }
//   }
//   return min;
// }

// const min = getMin(prices);
// console.log("min value is ", min);


const phones = [
    {name : 'samsung' , price: 20000, camera:'12mp' , color: 'black'},
    {name : 'xoami' , price: 18000, camera:'12mp' , color: 'black'},
    {name : 'oppo' , price: 30000, camera:'12mp' , color: 'black'},
    {name : 'Iphone' , price: 200000, camera:'12mp' , color: 'black'},
    {name : 'waltom' , price: 31000, camera:'12mp' , color: 'black'},
    {name : 'HTC' , price: 7000, camera:'12mp' , color: 'black'},
]

function getCheapestPhone (phones){
    let min = phones[0];
    for(const phone of phones){
            // console.log(phone);
            if( phone.price < min.price){ //max ber korar jonno > ata dilei hobe only
                min = phone;
            }
    }
    return min;
}

const cheap = getCheapestPhone(phones)
console.log('cheapest phone is:' , cheap);