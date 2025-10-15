let age: number = 25;
let hobby: string = "Padel";
let isAdult: boolean = true;
let fruit: any = "apple";

let fruits: string[] = ["apple", "orange", "banana"];
let arr: any[] = [22, "a", true];
let numArr: number[][] = [[1], [2]];

let employee: [number, string] = [1, "Jack"];
let employees: [number, string][] = [
  [1, "Sarah"],
  [2, "Jack"],
];

type Car = {
  brand: string,
  year: number
}

interface Car1 {
    brand: string,
    year:number
}

let newcar : Car1 = {
    brand: "Lexus",
    year: 2020
}

let x: string | number = 22

function add(x:number, y: number): number{
    return x + y
}

function copyArr<T>(arr: T[]): T[] {
    return [...arr]
}

let numCopy = copyArr<number>([1,2,3])
let strCopy = copyArr<string>(["1","2","3"])

enum EyeColor {
    brown = "Common eye color",
    blue = "Rare eye color",
    green = "Very rare eye color"
}

interface Student{
    name: string,
    age: number,
    eyeColor: EyeColor
}

function displayStudent (student: Student): void {
    const info: string = student.name + "\n" + student.age + "\n" + student.eyeColor
    document.body.innerText = info
}

displayStudent({
    name: "jack",
    age: 25,
    eyeColor: EyeColor.green
})