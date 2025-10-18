function waitingTime(waitingTimes, serialNumber) {
if (!Array.isArray(waitingTimes) || typeof serialNumber !== "number") {
return "Invalid Input"
}
let time = 0;
for (const waitingTime of waitingTimes) {
time = time + waitingTime;
}
let avg = Math.round(time / (waitingTimes.length));
let preMember = (serialNumber - 1);
let remainingMember = preMember - waitingTimes.length;
let isTime = remainingMember * avg;
return isTime;
}
const result = waitingTime([13,2,6,7,10], 6);
console.log(result);
