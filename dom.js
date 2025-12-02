// ** DOM - Document Object Model

/*
   * -> When the browser loads an HTML file, it converts it into a tree Javascript objects.
   * -> Each HTML tag becomes a node (usually an `Element` node).
   * -> Text inside tags becomes text nodes.
   * -> The root of this tree is the `document` object.
*/

// console.log(document.title);
// console.log(document.body);
// const title = document.getElementById("title");
// console.log(title);

// * getElementsByClassName
// const boxes = document.getElementsByClassName('box');
// console.log(boxes.length);
// console.log(boxes[0]);

// * getElementsByTagName
// const paragraphs = document.getElementsByTagName('p');
// console.log(paragraphs.length);

//  * Get all elements
// const allElements = document.getElementsByTagName("*");
// console.log(allElements);

// * Can be called on specific element
// const div = document.querySelector('div');
// const divParagraph = div.getElementsByTagName('p');
// console.log(divParagraph.length);

// *** querySelector (modern & most used)
// Returns FIRST matching element or null
// const intro = document.querySelector('.intro');
// console.log(intro);
// const container = document.querySelector('.container');
// console.log(container);
// const firstItem = document.querySelector('.item');
// console.log(firstItem);

// CSS selectors - very powerful!
// const activeItem = document.querySelector('.item.active');
// console.log(activeItem);
// // * Child selector
// const firstLi = document.querySelector('ul > li');
// const containerP = document.querySelector('.container > p');
// console.log(containerP);


// ** Pseudo-selectors
// const firstChild = document.querySelector('li:first-child');
// const lastChild = document.querySelector('li:last-child');
// const nthChild = document.querySelector('li:nth-child(2)');
// console.log(nthChild);

// ** Inserting Elements (Advanced)
// const list = document.getElementById('list');
// const item2 = document.getElementById('item2');
// const item1 = document.createElement('li');
// item1.textContent = "Thukzinn";
// console.log(item1);
// list.insertBefore(item1, item2);

// **DOM Events
/* DOM (Document Object Model) Events are actions or occurrences that happen in the browser, which you can respond to with javascript */

/*
  * -> Mouse Events: `click`, `dblclick`, `mouseover`, `mouseout`, `mousemove`
  * -> Keyboard Events: `keydown`, `keyup`, `keypress`
  * -> Form Events: `submit`, `change`, `focus`, `blur`, `input`
  * -> Window Events: `load`, `resize`, `scroll`, `unload`
*/

const input = document.getElementById('input');
const btn = document.getElementById('btn');

btn.addEventListener('click', (e) => console.log('click'));
// btn.addEventListener('dblclick', (e) => console.log('double click'));
// btn.addEventListener('mousedown', (e) => console.log('mouse button down'));
// btn.addEventListener('mouseup', (e) => console.log('mouse buton up'));
// btn.addEventListener('mouseenter', (e) => console.log('mouse enter'));
// btn.addEventListener('mouseleave', (e) => console.log('mouse leave'));
// btn.addEventListener('mouseover', (e) => console.log('mouse over'));
// btn.addEventListener('mouseout', (e) => console.log('mouse out'));
// btn.addEventListener('mousemove', (e) => console.log('mouse move'));

const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log("Form submitted");
});

const box = document.getElementById("colorBox");
box.addEventListener("mouseover", function(event){
    // Log event properties.
    // console.log("Event type: ", event.type);
    // console.log("event.target: ", event.target);
    // The element the listener was attached to (in this case, the box element)
    // console.log("event.currentTarget: ", event.currentTarget);

    // *Coordinates of the mouse pointer relative to the browser's viewport (the visible part of the window).
    console.log("clientX, clientY: ", event.clientX, event.clientY);

    // *Coordinates of the mouse pointer relative to the document/page(includes scrolling).
    console.log("pageX, pageY: ", event.pageX, event.pageY);

    // *Coordinates of the mouse pointer relative to padding edge of the box element itself. This is crucial for the color calculation.
    console.log("offsetX, offsetY: ", event.offsetX, event.offsetY);

    // *Coordinates of the mouse pointer relative to the physical screen of the users monitor.
    console.log("screenX, screenY: ", event.screenX, event.screenY);


    // *** Changes background color using mouse position
    const red = event.offsetX;
    const green = event.offsetY;
    const blue = (event.offsetX + event.offsetY) % 255;

    box.style.backgroundColor = `rgb(${red}, ${green}, ${blue} )`;
});


