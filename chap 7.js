// Eliminating Ambiguity with Parentheses

var result1 = 2 + 3 * 4;
console.log("2 + 3 * 4 =", result1); // 14

var result2 = (2 + 3) * 4;
console.log("(2 + 3) * 4 =", result2); // 20

var result3 = 10 - 4 / 2;
console.log("10 - 4 / 2 =", result3); // 8

var result4 = (10 - 4) / 2;
console.log("(10 - 4) / 2 =", result4); // 3

var result5 = 5 + 2 * 3 - 1;
console.log("5 + 2 * 3 - 1 =", result5); // 10

var result6 = (5 + 2) * (3 - 1);
console.log("(5 + 2) * (3 - 1) =", result6); // 14