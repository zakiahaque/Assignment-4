//convert inch to feet,miles t kilometer
// 12 inch =1feet

// function inchToFeet(inch){
//     const feet = inch /12 ;
//     return feet ;
// }
// console.log(inchToFeet(75));


function inchToFeet(inch){
    const feetFraction = inch /12 ;
    const feetNumber = parseInt(feetFraction);
    const inchRemaining = inch % 12 ;
    const result = feetNumber + ' ft ' + inchRemaining + ' inch ';
    return result ;
}
console.log(inchToFeet(75));



function mileToKilometer (mile){
    const kilo = mile * 1.60934 ;
    return kilo ;
}
console.log(mileToKilometer(75));



function kilometerToMile (kilo){
    const mile = kilo * 0.621371; ;
    return mile ;
}
console.log(kilometerToMile(75));