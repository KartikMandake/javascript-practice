const codingLanguages = ['JavaScript', 'Python', 'Java', 'C++', 'Ruby'];

// codingLanguages.forEach(function (language) {
//   console.log(`I love coding in ${language}!`);
// });

// codingLanguages.forEach((language) => {
//   console.log(`I love coding in ${language}!`);
// });


// function PrintLanguage(language) {
//   console.log(`I love coding in ${language}!`);
// }

// codingLanguages.forEach(PrintLanguage);

const myCodingLanguages = [
    { 
        name: 'JavaScript',
        paradigm: 'Prototype-based' },
    { 
        name: 'Python',
        paradigm: 'Multi-paradigm' 
    },
    { 
        name: 'Java', 
        paradigm: 'Object-oriented' 
    },
    { 
        name: 'C++', 
        paradigm: 'Multi-paradigm' 
    },
    { 
        name: 'Ruby', 
        paradigm: 'Object-oriented' 
     }
]

myCodingLanguages.forEach((language) => {
    console.log(`I love coding in ${language.name} which is a ${language.paradigm} language!`);
});