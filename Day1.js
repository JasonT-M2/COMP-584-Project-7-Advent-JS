//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
function findExpenseProduct(input) {
  //intialize numbers and put them into a set
  const numbers = input.trim().split("\n").map(Number);
  const seen = new Set();

  //for loop to loop through the numbers in the list to see if a pair hits the target value of 2020
  for (const num of numbers) {
    const target = 2020 - num;

    //once a pair has been found multiply the numbers togter to get target value
    if (seen.has(target)) {
      return num * target;
    }

    seen.add(num);
  }

  return null; // if no pair found
}

const input = `
1721
979
366
299
675
1456
`;

console.log(findExpenseProduct(input)); //output
