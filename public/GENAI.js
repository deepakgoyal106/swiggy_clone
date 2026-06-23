import { Tiktoken } from "js-tiktoken/lite";
import o200k_base from "js-tiktoken/ranks/o200k_base";

const enc = new Tiktoken(o200k_base);

let userQuery = "Hey buddy";
let tokens = enc.encode(userQuery);
console.log(tokens);

let decodedToken = enc.decode(tokens);
console.log(decodedToken)