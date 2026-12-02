// TODO: Create a multiline string using template literals
let multiLine = 
`this is
the multiline
string
using template literals`

// TODO: Create a function that uses template literals for HTML generation
function htmlGen() {
  let header = "Template Strings";
  let tags = ['template strings', 'javascripts', 'es6']; 
  
  let html =  `<h2>${header}</h2><ul>`;
  for (let x of tags) {
    html += `<li> ${x} </li>`;
  }
html +=`</ul>`;
return html
}
console.log(htmlGen());

// TODO: Convert regular functions to arrow functions
function greet(name) {
  return "hi " + name;}
//becomes
const greeting = name => "hi "  + name;
console.log(greet("shameeg"));
console.log(greeting("shameeg"));
 
// TODO: Use arrow functions with array methods
const fruits = ["Banana", "Orange", "Apple", "Mango"];
const fav = fruits.map(fruits=> `I love ${fruits}`)
const upperFruit = fruits.map(fruit => fruit.toUpperCase())

console.log(fav);
console.log(upperFruit);
