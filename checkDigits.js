function checkDigitsInName(name) {
  if (typeof name !== "string") {
    return "Invalid Input";
  }
  const digits = "0123456789";
  for (const digit of digits) {
    if (name.includes(digit)) {
      return true;
    }
  }
  return false;
}

const result = checkDigitsInName('zakia28')
console.log(result);
