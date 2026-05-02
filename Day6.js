// Count total "yes" answers where anyone in each group said yes
// Split input into groups (groups are separated by blank lines)

function sumYesAnswers(input) {
  const groups = input.trim().split("\n\n");

  let total = 0;

  for (const group of groups) {
    // remove newlines and combine all answers
    const answers = group.replace(/\n/g, "");

    // get unique letters using a Set
    // Split input into groups (groups are separated by blank lines)

    const unique = new Set(answers);
    // Add the number of unique "yes" answers for this group

    total += unique.size;
  }

  return total;
}

const input = `
abc

a
b
c

ab
ac

a
a
a
a

b
`;

console.log(sumYesAnswers(input)); // output
