    function displayCode(type) {
        const statementBox = document.getElementById('statement');
        const outputBox = document.getElementById('output');

        // Logic based on the button clicked
        switch(type) {
            case 'Concatenate':
                statementBox.innerText = "var message = 'Hello' + ' ' + 'World';";
                outputBox.innerText = "Hello World";
                break;
            case 'Prompt':
                let name = prompt("What is your name?");
                statementBox.innerText = "var name = prompt('What is your name?');";
                outputBox.innerText = name ? "Hello, " + name : "No name entered";
                break;
            // Add more cases as needed for the other buttons
            default:
                statementBox.innerText = "Logic for " + type + " goes here.";
                outputBox.innerText = "Pending implementation.";
        }
    }

    function clearFields() {
        document.getElementById('statement').innerText = "";
        document.getElementById('output').innerText = "";
    }