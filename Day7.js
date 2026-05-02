//https://nodejs.org/download/release/v4.8.6/docs/api/stream.html
// Count how many bag colors can eventually contain a "shiny gold" bag
function countOuterBags(input) {
  // Split input
  const lines = input.trim().split("\n");

  // Reverse graph:
  // grab the inner bag color and then create an array of outer bag colors that can contain it
  const canBeContainedBy = {};

  // Build the reverse mapping
  for (const line of lines) {
    // Split into outer bag and its contents
    const [outer, inner] = line.split(" bags contain ");

    // If no inner bags, skip
    if (inner === "no other bags.") continue;

    // Split multiple contained bags
    const parts = inner.split(", ");

    for (const part of parts) {
      // Extract the color name (ignore number)
      const match = part.match(/\d+ ([a-z ]+) bag/);
      const innerColor = match[1];

      // Initialize array if not already present
      if (!canBeContainedBy[innerColor]) {
        canBeContainedBy[innerColor] = [];
      }

      canBeContainedBy[innerColor].push(outer);
    }
  }

  // find all bag colors that can eventually contain "shiny gold"
  const seen = new Set(); // Track visited colors
  const stack = ["shiny gold"]; // Start from target bag

  while (stack.length > 0) {
    const current = stack.pop(); // Take next bag to process

    // Get all bags that can directly contain this one
    const parents = canBeContainedBy[current] || [];

    for (const p of parents) {
      if (!seen.has(p)) {
        seen.add(p); // Mark as seen
        stack.push(p); // Explore its parents too
      }
    }
  }

  // Total number of unique bag colors that can contain "shiny gold"
  return seen.size;
}

const input = `
light red bags contain 1 bright white bag, 2 muted yellow bags.
dark orange bags contain 3 bright white bags, 4 muted yellow bags.
bright white bags contain 1 shiny gold bag.
muted yellow bags contain 2 shiny gold bags, 9 faded blue bags.
shiny gold bags contain 1 dark olive bag, 2 vibrant plum bags.
dark olive bags contain 3 faded blue bags, 4 dotted black bags.
vibrant plum bags contain 5 faded blue bags, 6 dotted black bags.
faded blue bags contain no other bags.
dotted black bags contain no other bags.
`;

console.log(countOuterBags(input)); // output
