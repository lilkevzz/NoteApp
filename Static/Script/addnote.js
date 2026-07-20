const noteInput = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const notesList = document.getElementById('notesList');
// these are variables to get ID from HTML elements and store them in JS variables for further use.

let notes = []; //array the will contain saved notes.

addBtn.addEventListener("click", () => {
// addEventListener is a tool use to check if a button is clicked or not.
    const text = noteInput.value.trim(); //.trim removes spaces
    if (text === "") return;
    const content = {
        id: Date.now(), // Date.now() is a function to timestamp
        note_content: text, //
        saved: false
        };
    
    notes.push(content); //will push the content to the array notes.
    noteInput.value = ""; //then clears the input field after adding the note.
    displayTasks(); //a function to display the notes on the page.
});

//render
function displayTasks() {
    notesList.innerHTML = ""; //clears the list before displaying the new notes.
    
    notes.forEach((content) => { //forEach is a function that will loop through the array notes and display each note.
        const li = document.createElement("li"); //creates a new list item for each note.
        li.innerHTML = `<span>${content.note_content}</span>`
        notesList.appendChild(li);
    })
};