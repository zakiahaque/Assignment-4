function sendNotification(email) {
 
  if (typeof email !== "string") {
    return "Invalid Input";
  }

  // count how many '@' symbols exist
  let count = 0;
  for (const ch of email) {
    if (ch === "@") {
      count++;
    }
    if (count > 1) {
      break; // More than one '@' = invalid email
    }
  }


  const arr = email.split("@");
  const userName = arr[0];
  const domainName = arr[1];

  const msg = userName + " sent you an email from " + domainName;
  return msg;
}

console.log(sendNotification("zakia@gmail.com"));
