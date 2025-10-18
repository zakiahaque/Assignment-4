// leap year
// simple method
function isleapYear(year) {
  if (year % 4 === 0) {
    return true;
  } else {
    return false;
  }
}
console.log(isleapYear(2025));

console.log("------------------------------------------------------------");

// those yea r not divisible by 100 and also divisible by 4 that are leap year also if a year is divisible by 400 then it is a leap year
function isleapYear2(year) {
  if (year % 100 !== 0 && year % 4 !== 0) {
    return true;
  } else {
    if (year % 100 === 0 && year % 4 === 0) {
      return true;
    }
    return false;
  }
}
console.log(isleapYear2(2025));
console.log(isleapYear2(2020));
console.log(isleapYear2(2125));
console.log(isleapYear2(2520));
