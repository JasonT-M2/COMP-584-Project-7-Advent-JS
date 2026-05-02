//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replace

// Convert a boarding pass string into a seat ID
function getSeatId(pass) {
  // Replace characters with binary equivalents:
  // F (front) / L (left)
  // B (back) / R (right)
  const binary = pass.replace(/[FL]/g, "0").replace(/[BR]/g, "1");

  // First 7 bits represent the row
  const row = parseInt(binary.slice(0, 7), 2);

  // Last 3 bits represent the column
  const col = parseInt(binary.slice(7), 2);

  // Seat ID formula: row * 8 + column
  return row * 8 + col;
}

// Find the highest seat ID from a list of boarding passes
// Split input into individual boarding passes
function findHighestSeatId(input) {
  const passes = input.trim().split("\n");

  let maxId = 0;

  for (const pass of passes) {
    // Convert each boarding pass into a seat ID
    const id = getSeatId(pass);

    // Update maxId if this seat ID is larger
    if (id > maxId) {
      maxId = id;
    }
  }

  // Return the highest seat ID
  return maxId;
}
const input = `
BFFFBBFRRR
FFFBBBFRRR
BBFFBBFRLL
`;

console.log(findHighestSeatId(input)); // output
