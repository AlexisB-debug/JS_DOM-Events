console.log("Script attached");
/*----------- Exercise #1: SELECTING/MANIPULATING ELEMENTS -----------*/

// Select Node #1 and change the text to: "I used the getElementById("node1") method to access this"
let node1 = document.getElementById("node1");
node1.textContent = "I used the getElementById(\"node1\") method to access this";

// Select Node #2 and change the text to: "I used the getElementsByClassName("node2") method to access this" */
let node2 = document.getElementsByClassName("node2")[0];
node2.textContent = "I used the getElementsByClassName(\"node2\") method to access this";

// Select ALL the h3 tags and change the text to: "I used the getElementsByTagName("h3") method to access all of these" */
let h3Tags = document.getElementsByTagName("h3");
for (let h3 of h3Tags) {
    h3.textContent = "I used the getElementsByTagName(\"h3\") method to access all of these";
}

/*----------- Exercise #2: CREATING/APPENDING/INSERTING ELEMENTS/OBJECTS -----------*/

// TODO: Create a paragraph element using this document.createElement() and put this text inside "This node was created using the createElement() method"
let newParagraph = document.createElement("p");
newParagraph.textContent = "This node was created using the createElement() method";

// TODO: Append the created node to the parent node using the element.appendChild() method
let parent = document.querySelector("#parent");
parent.appendChild(newParagraph);

// TODO: Create a <a> element using this document.createElement() and put this text inside "I am a <a> tag"
let newLink = document.createElement("a");
newLink.textContent = "I am a <a> tag";

// BONUS: Add a link href to the <a>
newLink.href = "https://truecoders.io/";
newLink.target = "_blank";

// TODO: Insert the created <a> in the parent but before the <p> you just created using the element.insertBefore() method
parent.insertBefore(newLink, newParagraph);

/*----------- Exercise #3: REMOVING/REPLACING ELEMENTS/OBJECTS -----------*/

// TODO: Replace the "Child Node" with a new <p> element that reads "New Child Node"
let exercise3Container = document.querySelector("#exercise-container3");
let oldChild = document.querySelector("#N1");

let newChild = document.createElement("p");
newChild.textContent = "New Child Node";

exercise3Container.replaceChild(newChild, oldChild);

// TODO: Remove the "New Child Node"

// Uses setTimeout with a callback function to remove the child node after five seconds
setTimeout(() => {
    exercise3Container.removeChild(newChild);
}, 5000); // 5000 milliseconds = 5 seconds

/*----------- Exercise #4: LIST ITEMS ----------- */
// Use the following array of values to generate a list on the DOM

let list = [ "apples", "bananas", "carrots", "dragon fruit", "eggplant", "fish", "grapes", "honey", "ice bag", "juice (any kind)" ];

// TODO: Create an unordered list element
let ul = document.createElement("ul");

// TODO: Iterate over the array values, and create a list item element for each
for (let item of list) {
    let li = document.createElement("li");
    li.textContent = item;

    // TODO: Append the new list items to the unordered list element
    ul.appendChild(li);
}

// TODO: Append the unordered list to the `div#container` under exercise 4 
let container = document.querySelector("#container");
container.appendChild(ul);

/*----------- Exercise #5: DOM EVENTS --------------*/

// TODO: write a function called "show" which creates a new div with an alerting message to the user with this message
// -> "Clicking the button triggers the onclick event, which calls the JS function show()... which alerts the user"
// This div should be a 'modal' that covers the main content on the screen
function show() {
    let modal = document.createElement("div");
    modal.id = "modal";

    let modalCard = document.createElement("div");
    modalCard.classList.add("modal-card");

    let message = document.createElement("p");
    message.textContent = "Clicking the button triggers the onclick event, which calls the JS function show()... which alerts the user";

    // BONUS: The modal popup should be able to be closed. Refactor for this functionality
    let closeBtn = document.createElement("button");
    closeBtn.textContent = "Close";
    closeBtn.addEventListener("click", () => {
        document.body.removeChild(modal);
    });
    
    modalCard.appendChild(message);
    modalCard.appendChild(closeBtn);
    modal.appendChild(modalCard);
    document.body.appendChild(modal);
}

let btn = document.querySelector("#btn");
btn.addEventListener("click", show);
