const fs = require("fs");

// Step 1: Read JSON file
const data = fs.readFileSync("roots.json", "utf-8");
const json = JSON.parse(data);

// Step 2: Decode Base64 values
function decodeBase64(value) {
  return Number(Buffer.from(value, "base64").toString("utf-8"));
}

const x = decodeBase64(json.x);
const y = decodeBase64(json.y);

// Step 3: Find constant c
const c = x * y;

// Output
console.log("Decoded root x:", x);
console.log("Decoded root y:", y);
console.log("Constant c:", c);
