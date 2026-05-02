function countTrees(input) {
  //turn the grid into an array of rows
  const grid = input.trim().split("\n");

  //store the width of the row and intizliae amount of columns and trees
  const width = grid[0].length;
  let x = 0;
  let trees = 0;

  //loop through and if there is a tree denoted by # then increment by 1
  for (let y = 0; y < grid.length; y++) {
    if (grid[y][x % width] === "#") {
      trees++;
    }

    x += 3; // move right 3
  }

  //return amount of trees hit
  return trees;
}

const input = `
..##.......
#...#...#..
.#....#..#.
..#.#...#.#
.#...##..#.
..#.##.....
.#.#.#....#
.#........#
#.##...#...
#...##....#
.#..#...#.#
`;

console.log(countTrees(input)); // output
