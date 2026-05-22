const fs = require('fs');
const pdf = require('pdf-parse');

let dataBuffer = fs.readFileSync('../Image & Logo/my-cv.pdf');

pdf(dataBuffer).then(function(data) {
    console.log("PDF TEXT:\n" + data.text);
}).catch(function(err) {
    console.error("ERROR:\n" + err);
});
