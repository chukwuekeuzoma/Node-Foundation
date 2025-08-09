const {
  userInfo,
  uptime,
  release,
  totalmem,
  freemem,
  version,
  type,
} = require("os");

//info about the current user
console.log(userInfo());

// method returns the system uptime in seconds
console.log(`The system uptime is ${uptime()} seconds`);

const currentOS = {
  name: type(),
  release: release(),
  totalMemory: totalmem(),
  freeMemory: freemem(),
  version: version(),
};

console.log(currentOS);
