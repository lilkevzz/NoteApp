const noteInput = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const notesList = document.getElementById('notesList');
// these are variables to get ID from HTML elements and store them in JS variables for further use.

let notes = []; //array the will contain saved notes.

// noteinput is hidden by default, until clicked
noteInput.style.display = "none";

//-------------------------------------------------------------------------------
addBtn.addEventListener("click", () => {
    // addEventListener is a tool use to check if a button is clicked or not.
    // Check what state we're in: is the input box currently hidden?
    if (noteInput.style.display === "none") {
        noteInput.style.display = "block"; // reveal it
        noteInput.focus();                 // put the cursor straight in, so the user can start typing immediately
        return; // stop here — this click's only job was to open the box, not add a note yet
    }

    // If we reach this line, the input was already visible, so this click means "submit what's typed"
    submitNote();
});

// Pseudocode also says "clicks addBtn OR enter key" — this listener covers the Enter key path
noteInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        submitNote();
    }
}); // for easy adding, using the enter key to submit the text
//-------------------------------------------------------------------------------

function submitNote() {
    const text = noteInput.value.trim(); //.trim removes spaces
    if (text === "") return;
    const content = {
        id: Date.now(),     // Date.now() is a function to timestamp
        note_content: text, // the text that the user has inputted
        saved: false        // checker
    };
    notes.push(content);                //will push the content to the array notes.
    noteInput.value = "";               //then clears the input field after adding the note.
    noteInput.style.display = "none";   //hides the input field after adding the note.
    DisplayNotes();                     //a function to display the notes on the page.
};

//render
function DisplayNotes() {
    notesList.innerHTML = ""; //clears the list before displaying the new notes.
    
    notes.forEach((content) => { //forEach is a function that will loop through the array notes and display each note.
        const li = document.createElement("li"); //creates a new list item for each note.
        li.innerHTML = `<span>${content.note_content}</span>`
        notesList.appendChild(li);
    })
};