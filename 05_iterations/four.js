const myobject = {
    js: 'javascript',
    cpp: 'cplusplus',
    rb: 'ruby',
    py: 'python',
    java: 'java',
    cs: 'csharp'
};

for (const key in myobject) {
    // console.log(key);
    // console.log(myobject[key]);
    console.log(`${key} shortcut is for ${myobject[key]}`);
}

const arr = [1, 2, 3, 4, 5];

for (const index in arr) {
    console.log(`index is: ${index} and value is: ${arr[index]}`);
}

const map = new Map();
map.set('name', 'kartik');
map.set('age', 22);
map.set('city', 'pune');

for (const [key, value] of map) {
    console.log(`key is: ${key} and value is: ${value}`);
}//will throw an error because map is not iterable. To iterate over a map, we can use for...of loop.

