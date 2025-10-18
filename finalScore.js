function calculateFinalScore(obj) {
  if (typeof obj !== "object") {
    return "Invalid Input";
  }
  let parentProfession = 0;
  if (obj.isFFamily) {
    parentProfession = 20;
  }
  let finalScore = obj.testScore + obj.schoolGrade + parentProfession;
  if (finalScore < 80) {
    return false;
  }
  return true;
}

const result = calculateFinalScore({
  name: "Rajib",
  testScore: 15,
  schoolGrade: 25,
  isFFamily: true,
});
console.log(result);
