const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

function rightTriangle(rows) {
  console.log("\nRight Triangle:");
  for (let row = 1; row <= rows; row++) console.log("* ".repeat(row));
}

function pyramid(rows) {
  console.log("\nPyramid:");
  for (let row = 1; row <= rows; row++) {
    console.log(" ".repeat(rows - row) + "* ".repeat(row));
  }
}

function invertedPyramid(rows) {
  console.log("\nInverted Pyramid:");
  for (let row = rows; row >= 1; row--) {
    console.log(" ".repeat(rows - row) + "* ".repeat(row));
  }
}

console.log("=== NUMBER / STAR PATTERN GENERATOR ===");
rl.question("Enter number of rows (1-20): ", (input) => {
  const rows = Number(input);
  if (!Number.isInteger(rows) || rows < 1 || rows > 20) {
    console.log("Please enter a whole number from 1 to 20.");
    rl.close();
    return;
  }

  console.log("\n1. Right triangle\n2. Pyramid\n3. Inverted pyramid\n4. All patterns");
  rl.question("Choose a pattern (1-4): ", (choice) => {
    if (choice === "1") rightTriangle(rows);
    else if (choice === "2") pyramid(rows);
    else if (choice === "3") invertedPyramid(rows);
    else if (choice === "4") {
      rightTriangle(rows);
      pyramid(rows);
      invertedPyramid(rows);
    } else console.log("Invalid choice.");
    rl.close();
  });
});
