const path = require("path");
const fs = require("fs");

// get our data by reading the provided json file 
const file =  process.env.DATAFILE || 'paintings-nested.json';
const jsonPath = path.join(__dirname, '../data', file);
// read file contents synchronously 
const jsonData = fs.readFileSync(jsonPath, 'utf8');
// convert string data into JSON object 
const paintings = JSON.parse(jsonData);

module.exports = {
    filename: file,
    data: paintings
};