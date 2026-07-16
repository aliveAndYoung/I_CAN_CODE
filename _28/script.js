// CRUD ==> Create Read Update Delete

// 1. SELECTORS
const itemForm = document.getElementById("item-form");
const nameInput = document.getElementById("item-name");
const imageInput = document.getElementById("item-image");
const descInput = document.getElementById("item-desc");
const editIdInput = document.getElementById("edit-id");
const formHeading = document.getElementById("form-heading");
const cardsContainer = document.getElementById("cards-container");

// declare vs update ;
// string;
// let name; //declare
// name = "ahmed";
// name = "youssef";
// name = "rafik";
// let names = ["ahmed", "youssef", "rafik"];
// console.log(typeof name);
// console.log(typeof names);

// 2. MODULAR COMPONENT FUNCTIONS
// oop vs functional programming
// Job: Read form inputs and return a clean data object
function getFormData() {
    let name_ = nameInput.value.trim();
    let img = imageInput.value.trim();
    let desc_ = descInput.value.trim();
    let _id = editIdInput.value.trim();

    return {
        name: name_,
        image: img,
        desc: desc_,
        id: _id,
    };
}

// let person = ["ahmed", "tanta", 25];
// personn = {
//     name: "ahmed",
//     age: 25,
//     city: "tanta",
// };
// console.log(person[0]);
// console.log(personn["city"]);
// console.log(person[2]);

// Job: Reset form values and heading back to defaults
function clearForm() {
    itemForm.reset();
    editIdInput.value = "";
    formHeading.textContent = "Add Item";
}

// Job: Build a brand new card DOM node
function createCard(data) {
    const card = document.createElement("div");
    card.className = "card";
    card.setAttribute("data-id", Date.now().toString());

    card.innerHTML = `
        <img src="${data.image}" alt="${data.name}">
        <h3>${data.name}</h3>
        <p>${data.desc}</p>
        <div class="actions">
          <button class="btn-edit">Edit</button>
          <button class="btn-delete">Delete</button>
        </div>
      `;
    return card;
}

// Job: Update the text and image of an existing card node in the DOM
function updateCard(cardElement, data) {
    cardElement.querySelector("img").src = data.image;
    cardElement.querySelector("img").alt = data.name;
    cardElement.querySelector("h3").textContent = data.name;
    cardElement.querySelector("p").textContent = data.desc;
}

// Job: Pop existing card values back into form inputs to edit them
function fillFormForEdit(cardElement) {
    nameInput.value = cardElement.querySelector("h3").textContent;
    imageInput.value = cardElement.querySelector("img").src;
    descInput.value = cardElement.querySelector("p").textContent;

    editIdInput.value = cardElement.getAttribute("data-id");
    formHeading.textContent = "Edit Item";
    nameInput.focus();
}

// 3. MAIN EVENT HANDLERS
// event
// listen
// eventListener
// Handle Form Submit (Create or Update)
itemForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = getFormData();

    if (data.id) {
        // Find existing card on page and update it
        const existingCard = document.querySelector(
            `.card[data-id="${data.id}"]`,
        );
        if (existingCard) {
            updateCard(existingCard, data);
        }
    } else {
        // Create new card and append it to display
        const newCard = createCard(data);
        cardsContainer.appendChild(newCard);
    }

    clearForm();
});

// Handle Card Clicks (Delete & Edit via Event Delegation)
cardsContainer.addEventListener("click", function (event) {
    const target = event.target;
    const card = target.closest(".card");
    if (!card) return;

    if (target.classList.contains("btn-delete")) {
        if (confirm("Delete this item?")) {
            card.remove();
        }
    }

    if (target.classList.contains("btn-edit")) {
        fillFormForEdit(card);
    }
});
