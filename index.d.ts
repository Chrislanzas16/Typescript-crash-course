declare let age: number;
declare let hobby: string;
declare let isAdult: boolean;
declare let fruit: any;
declare let fruits: string[];
declare let arr: any[];
declare let numArr: number[][];
declare let employee: [number, string];
declare let employees: [number, string][];
type Car = {
    brand: string;
    year: number;
};
interface Car1 {
    brand: string;
    year: number;
}
declare let newcar: Car1;
declare let x: string | number;
declare function add(x: number, y: number): number;
declare function copyArr<T>(arr: T[]): T[];
declare let numCopy: number[];
declare let strCopy: string[];
declare enum EyeColor {
    brown = "Common eye color",
    blue = "Rare eye color",
    green = "Very rare eye color"
}
interface Student {
    name: string;
    age: number;
    eyeColor: EyeColor;
}
declare function displayStudent(student: Student): void;
//# sourceMappingURL=index.d.ts.map