#!/usr/bin/env node
const userName = process.argv[2];
const age = process.argv[3];
console.log(`My name is ${userName} and I am ${age} years old`);

// argv-argument vectors
console.log(process.argv);
