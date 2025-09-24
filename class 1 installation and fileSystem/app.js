// const {add} = require("./utiles.js")
// console.log(add(23,45))

import { mul } from "./utiles.js"

console.log(mul(34,3))

import fs from "fs";
// fs.writeFileSync("text.txt","hello1");

// const data = fs.readFileSync("text.txt" ,"utf-8")
// console.log(data)

// fs.appendFileSync("text.txt", "\n Raheel Rajpoot");
// fs.appendFileSync("text.txt", "\n rao");
// fs.unlinkSync("text.txt")

// fs.mkdirSync("Newfolder");
fs.mkdirSync("Newfolder/index.js" , {recursive: true});

// console.log("hello");
// const a = 3;
// const b = 4;
// const c = a + b;
// console.log("sum is ",c)
