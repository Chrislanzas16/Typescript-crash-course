"use strict";
let age = 25;
let hobby = "Padel";
let isAdult = true;
let fruit = "apple";
let fruits = ["apple", "orange", "banana"];
let arr = [22, "a", true];
let numArr = [[1], [2]];
let employee = [1, "Jack"];
let employees = [
    [1, "Sarah"],
    [2, "Jack"],
];
let newcar = {
    brand: "Lexus",
    year: 2020
};
let x = 22;
function add(x, y) {
    return x + y;
}
function copyArr(arr) {
    return [...arr];
}
let numCopy = copyArr([1, 2, 3]);
let strCopy = copyArr(["1", "2", "3"]);
var EyeColor;
(function (EyeColor) {
    EyeColor["brown"] = "Common eye color";
    EyeColor["blue"] = "Rare eye color";
    EyeColor["green"] = "Very rare eye color";
})(EyeColor || (EyeColor = {}));
function displayStudent(student) {
    const info = student.name + "\n" + student.age + "\n" + student.eyeColor;
    document.body.innerText = info;
}
displayStudent({
    name: "jack",
    age: 25,
    eyeColor: EyeColor.green
});
//# sourceMappingURL=index.js.map