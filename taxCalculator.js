function calculateTax(income, expenses) {
  if (income < 0 || expenses < 0) {
    return "invalid input";
  }
  let taxIncome = income - expenses;
  let tax = taxIncome * 0.2;
  return tax;
}
const tax = calculateTax(-5000, 2000);
console.log(tax);
