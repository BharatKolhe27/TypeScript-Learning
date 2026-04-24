// 1. Custom Guard ('is')
function isBird(animal: Bird | Fish): animal is Bird {
  // Returns true if 'fly' exists; tells TS it's definitely a Bird
  return (animal as Bird).fly !== undefined;
}

// 2. The 'in' Operator
function handleUser(user: Admin | Guest) {
  if ("deleteUser" in user) {
    user.deleteUser(); // TS sees 'deleteUser' and knows it's an Admin
  } else {
    user.browse(); // Otherwise, it must be a Guest
  }
}

// 3. The 'typeof' Guard
function printLength(val: string | number) {
  if (typeof val === "string") {
    console.log(val.length); // Safe to use string methods
  } else {
    console.log(val.toFixed(2)); // Safe to use number methods
  }
}

// 4. The 'instanceof' Guard
function formatData(data: Date | string[]) {
  if (data instanceof Date) {
    console.log(data.toUTCString()); // Checks if object was created from Date class
  } else {
    console.log(data.join(", ")); // If not Date, TS treats it as string array
  }
}
