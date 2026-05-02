//https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map

function countValidPassports(input) {
  //split each section into fields of passports
  const passports = input.trim().split("\n\n");

  //fields that are required by the specs
  const requiredFields = ["byr", "iyr", "eyr", "hgt", "hcl", "ecl", "pid"];

  let validCount = 0;

  //loop through all the passports and check each field
  //if each field is found then we can include it into a mpa of keys
  for (const passport of passports) {
    const fields = passport.split(/\s+/); // split by spaces or newlines
    const keys = fields.map((f) => f.split(":")[0]);

    //if the passport has all required filelds than count
    const hasAllRequired = requiredFields.every((field) =>
      keys.includes(field),
    );

    if (hasAllRequired) {
      validCount++;
    }
  }

  return validCount;
}
const input = `
ecl:gry pid:860033327 eyr:2020 hcl:#fffffd
byr:1937 iyr:2017 cid:147 hgt:183cm

iyr:2013 ecl:amb cid:350 eyr:2023 pid:028048884
hcl:#cfa07d byr:1929

hcl:#ae17e1 iyr:2013
eyr:2024
ecl:brn pid:760753108 byr:1931
hgt:179cm

hcl:#cfa07d eyr:2025 pid:166559648
iyr:2011 ecl:brn hgt:59in
`;

console.log(countValidPassports(input)); // 2
