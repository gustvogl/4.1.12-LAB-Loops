const contacts = [
  {
    name: "Maxwell Wright",
    phone: "123456789",
    email: "maxwell@example.com"
  },
  {
    name: "Raja Villarreal",
    phone: "987654321",
    email: "raja@example.com"
  },
  {
    name: "Helen Richards",
    phone: "456789123",
    email: "helen@example.com"
  }
];

const output = document.getElementById("output");

function formatContact(contact) {
  return `Name: ${contact.name}\nPhone: ${contact.phone}\nEmail: ${contact.email}`;
}

function showMessage(message) {
  output.textContent = message;
  console.log(message);
}

function showFirstContact() {
  showMessage(`First contact:\n\n${formatContact(contacts[0])}`);
}

function showLastContact() {
  const lastContact = contacts[contacts.length - 1];
  showMessage(`Last contact:\n\n${formatContact(lastContact)}`);
}

function showAllContacts() {
  let message = "All contacts:\n\n";

  for (const contact of contacts) {
    message += `${formatContact(contact)}\n-------------------------\n`;
  }

  showMessage(message);
}

function addNewContact() {
  const name = prompt("Enter contact name:");
  const phone = prompt("Enter contact phone:");
  const email = prompt("Enter contact email:");

  if (name && phone && email) {
    contacts.push({
      name: name,
      phone: phone,
      email: email
    });

    showMessage("New contact added successfully.");
  } else {
    showMessage("Contact was not added. All fields are required.");
  }
}

function quitProgram() {
  showMessage("Program finished.");
  document.querySelectorAll("button").forEach(button => {
    button.disabled = true;
  });
}

document.getElementById("firstBtn").addEventListener("click", showFirstContact);
document.getElementById("lastBtn").addEventListener("click", showLastContact);
document.getElementById("allBtn").addEventListener("click", showAllContacts);
document.getElementById("newBtn").addEventListener("click", addNewContact);
document.getElementById("quitBtn").addEventListener("click", quitProgram);

// Versão com loop usando prompt, como o enunciado pede.
function runPromptProgram() {
  let running = true;

  while (running) {
    let action = prompt("Choose an option: first, last, all, new or quit");

    if (action === null) {
      action = "quit";
    }

    action = action.toLowerCase();

    switch (action) {
      case "first":
        showFirstContact();
        break;

      case "last":
        showLastContact();
        break;

      case "all":
        showAllContacts();
        break;

      case "new":
        addNewContact();
        break;

      case "quit":
        quitProgram();
        running = false;
        break;

      default:
        showMessage("Invalid option. Use: first, last, all, new or quit.");
        break;
    }
  }
}

// Descomente a linha abaixo se o professor exigir o programa rodando apenas por prompt.
// runPromptProgram();
