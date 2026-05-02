//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/match
//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
function getValidPasswords(input) {
  //seperate input
  const lines = input.trim().split("\n");

  const validPasswords = [];

  //loop through and parse each line input using .match to extract the individual values into an object
  for (const line of lines) {
    const match = line.match(/(\d+)-(\d+) (\w): (\w+)/);

    //using the .match values we place them into the appropriate places where the first number represents min
    //second number max sperated by the dash
    //the letter that is required in the password spec
    //and the rest of the line specifically the password itself
    //also for min and max values we are parsing into numbres (NOTE: the 10 in match is talking about base 10 numbers)
    const min = parseInt(match[1], 10);
    const max = parseInt(match[2], 10);
    const letter = match[3];
    const password = match[4];

    //this spreads each indiviual letter in the password into an array of characters
    //then we count the letter and how many times it appears in the password
    const count = [...password].filter((c) => c === letter).length;

    //check if valid
    if (count >= min && count <= max) {
      validPasswords.push(password);
    }
  }

  //return both the correct amount of passwords valid and which passwords are valid
  return {
    count: validPasswords.length,
    passwords: validPasswords,
  };
}

//example input
const input = `
1-3 a: abcde
1-3 b: cdefg
2-9 c: ccccccccc
`;

const result = getValidPasswords(input);

//output
console.log("Valid count:", result.count);
console.log("Valid passwords:", result.passwords);
