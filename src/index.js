// import XXXX from ".../YYYY"
// import * as allesVonTest from "./test"; Alternative mit Punkt arbeiten siehe Zeile 8

import { dateTest, testAlert, testString } from "./test";
import beispielFunction from "./test2";

alert("Hallo Welt");

testAlert(testString);
//allesVonTest.testAlert(allesVonTest.testString);

beispielFunction();

//const obj = { a: 1, b: 2 };
//const a = obj.a;
//const b= obj.b;
//Destructuring:
//const { a, b } = obj;

console.log(dateTest(new Date()));
