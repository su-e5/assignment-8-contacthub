


var allContacts = JSON.parse(localStorage.getItem("contacts")) || [];

var updateIndex = -1;



var nameInput = document.getElementById("fullName");
var phoneInput = document.getElementById("phoneNumber");
var emailInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");

var favoriteInput = document.getElementById("isFavorite");
var emergencyInput = document.getElementById("isEmergency");

var searchInput = document.getElementById("searchInput");

var rowData = document.getElementById("rowData");
var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");

var saveBtn = document.getElementById("saveContactBtn");
var updateBtn = document.getElementById("updateContactBtn");

var contactForm = document.getElementById("contactForm");

var modalElement = document.getElementById("addContactModal");
var contactModal = bootstrap.Modal.getOrCreateInstance(modalElement);


function saveContacts() {
    localStorage.setItem("contacts", JSON.stringify(allContacts));
}



function displayContacts(contacts) {

    var cartoona = "";

    if (contacts.length === 0) {
        rowData.innerHTML = `
            <div class="col-12">
                <p class="empty-state">No contacts found</p>
            </div>
        `;
        return;
    }

    for (var i = 0; i < contacts.length; i++) {

        cartoona += `
        <div class="col-md-6">
            <div class="contact-card">

                <div class="contact-header">
                    <div class="contact-avatar bg-primary
                        ${contacts[i].favorite ? "favorite" : ""}
                        ${contacts[i].emergency ? "emergency" : ""}">
                        ${contacts[i].name.substring(0, 2).toUpperCase()}
                    </div>

                    <div class="contact-info">
                        <h4>${contacts[i].name}</h4>
                    </div>
                </div>

                <div class="contact-details">

                    <div class="contact-detail phone">
                        <i class="fas fa-phone"></i>
                        <span>${contacts[i].phone}</span>
                    </div>

                    <div class="contact-detail email">
                        <i class="fas fa-envelope"></i>
                        <span>${contacts[i].email}</span>
                    </div>

                    <div class="contact-detail address">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${contacts[i].address}</span>
                    </div>

                </div>

                <div class="contact-tags">
                    <span class="tag ${contacts[i].group}">
                        ${contacts[i].group}
                    </span>

                    ${contacts[i].emergency ?
                    '<span class="tag emergency">Emergency</span>' : ""}
                </div>

                <div class="contact-actions">

                    <a href="tel:${contacts[i].phone}" class="contact-action call">
                        <i class="fas fa-phone"></i>
                    </a>

                    <a href="mailto:${contacts[i].email}" class="contact-action email">
                        <i class="fas fa-envelope"></i>
                    </a>

                    <button class="contact-action favorite ${contacts[i].favorite ? "active" : ""}"
                        onclick="toggleFavorite(${i})">
                        <i class="fas fa-star"></i>
                    </button>

                    <button class="contact-action emergency ${contacts[i].emergency ? "active" : ""}"
                        onclick="toggleEmergency(${i})">
                        <i class="fas fa-heart"></i>
                    </button>

                    <button class="contact-action" onclick="editContact(${i})">
                        <i class="fas fa-edit"></i>
                    </button>

                    <button class="contact-action delete" onclick="deleteContact(${i})">
                        <i class="fas fa-trash"></i>
                    </button>

                </div>

            </div>
        </div>
        `;
    }

    rowData.innerHTML = cartoona;
}




function displayFavorites() {

    var cartoona = "";

    for (var i = 0; i < allContacts.length; i++) {

        if (allContacts[i].favorite === true) {

            cartoona += `
            <div class="sidebar-contact-card">

                <div class="sidebar-contact-avatar">
                    ${allContacts[i].name.substring(0, 2).toUpperCase()}
                </div>

                <div class="sidebar-contact-info">
                    <h5>${allContacts[i].name}</h5>
                    <p>${allContacts[i].phone}</p>
                </div>

                <a href="tel:${allContacts[i].phone}"
                    class="sidebar-call-btn favorites-call">
                    <i class="fas fa-phone"></i>
                </a>

            </div>
            `;
        }
    }

    if (cartoona === "") {
        cartoona = '<p class="empty-state">No favorite contacts yet</p>';
    }

    favoritesList.innerHTML = cartoona;
}




function displayEmergency() {

    var cartoona = "";

    for (var i = 0; i < allContacts.length; i++) {

        if (allContacts[i].emergency === true) {

            cartoona += `
            <div class="sidebar-contact-card">

                <div class="sidebar-contact-avatar">
                    ${allContacts[i].name.substring(0, 2).toUpperCase()}
                </div>

                <div class="sidebar-contact-info">
                    <h5>${allContacts[i].name}</h5>
                    <p>${allContacts[i].phone}</p>
                </div>

                <a href="tel:${allContacts[i].phone}"
                    class="sidebar-call-btn emergency-call">
                    <i class="fas fa-phone"></i>
                </a>

            </div>
            `;
        }
    }

    if (cartoona === "") {
        cartoona = '<p class="empty-state">No emergency contacts yet</p>';
    }

    emergencyList.innerHTML = cartoona;
}




function updateDashboard() {

    var favorites = 0;
    var emergency = 0;

    for (var i = 0; i < allContacts.length; i++) {

        if (allContacts[i].favorite === true) {
            favorites++;
        }

        if (allContacts[i].emergency === true) {
            emergency++;
        }
    }

    document.getElementById("totalContacts").innerHTML = allContacts.length;

    document.getElementById("favoritesCount").innerHTML = favorites;

    document.getElementById("emergencyCount").innerHTML = emergency;

    document.getElementById("contactsCount").innerHTML = allContacts.length;
}



function displayAll() {

    displayContacts(allContacts);

    displayFavorites();

    displayEmergency();

    updateDashboard();
}



function resetForm() {

    contactForm.reset();

    updateIndex = -1;

    saveBtn.classList.remove("d-none");

    updateBtn.classList.add("d-none");

    document.getElementById("addContactModalLabel").innerHTML =
        "Add New Contact";
}



function addContact() {

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    var phonePattern = /^\+?[0-9\s()-]{7,20}$/;
    var phoneDigits = phoneInput.value.replace(/\D/g, "");

    if (!phonePattern.test(phoneInput.value.trim()) ||
        phoneDigits.length < 7 || phoneDigits.length > 15) {

        Swal.fire("Invalid Phone", "Enter a valid phone number", "error");
        return;
    }

    var contact = {

        name: nameInput.value.trim(),

        phone: phoneInput.value.trim(),

        email: emailInput.value.trim(),

        address: addressInput.value.trim(),

        group: groupInput.value,

        notes: notesInput.value.trim(),

        favorite: favoriteInput.checked,

        emergency: emergencyInput.checked

    };

    allContacts.push(contact);

    saveContacts();

    displayAll();

    contactModal.hide();

    resetForm();

    Swal.fire("Added!", "Contact added successfully", "success");
}



function editContact(index) {

    updateIndex = index;

    nameInput.value = allContacts[index].name;

    phoneInput.value = allContacts[index].phone;

    emailInput.value = allContacts[index].email;

    addressInput.value = allContacts[index].address;

    groupInput.value = allContacts[index].group;

    notesInput.value = allContacts[index].notes;

    favoriteInput.checked = allContacts[index].favorite;

    emergencyInput.checked = allContacts[index].emergency;

    saveBtn.classList.add("d-none");

    updateBtn.classList.remove("d-none");

    document.getElementById("addContactModalLabel").innerHTML =
        "Update Contact";

    contactModal.show();
}




function updateContact() {

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    var phonePattern = /^\+?[0-9\s()-]{7,20}$/;
    var phoneDigits = phoneInput.value.replace(/\D/g, "");

    if (!phonePattern.test(phoneInput.value.trim()) ||
        phoneDigits.length < 7 || phoneDigits.length > 15) {

        Swal.fire("Invalid Phone", "Enter a valid phone number", "error");
        return;
    }

    allContacts[updateIndex].name = nameInput.value.trim();

    allContacts[updateIndex].phone = phoneInput.value.trim();

    allContacts[updateIndex].email = emailInput.value.trim();

    allContacts[updateIndex].address = addressInput.value.trim();

    allContacts[updateIndex].group = groupInput.value;

    allContacts[updateIndex].notes = notesInput.value.trim();

    allContacts[updateIndex].favorite = favoriteInput.checked;

    allContacts[updateIndex].emergency = emergencyInput.checked;

    saveContacts();

    displayAll();

    contactModal.hide();

    resetForm();

    Swal.fire("Updated!", "Contact updated successfully", "success");
}





function deleteContact(index) {

    Swal.fire({

        title: "Are you sure?",

        text: "You won't be able to restore this contact!",

        icon: "warning",

        showCancelButton: true,

        confirmButtonText: "Yes, delete it!"

    }).then(function (result) {

        if (result.isConfirmed) {

            allContacts.splice(index, 1);

            saveContacts();

            displayAll();

            Swal.fire("Deleted!", "Contact has been deleted", "success");
        }
    });
}



function toggleFavorite(index) {

    allContacts[index].favorite = !allContacts[index].favorite;

    saveContacts();

    displayAll();
}



function toggleEmergency(index) {

    allContacts[index].emergency = !allContacts[index].emergency;

    saveContacts();

    displayAll();
}




searchInput.addEventListener("input", function () {

    var searchValue = searchInput.value.toLowerCase();

    var searchResult = [];

    for (var i = 0; i < allContacts.length; i++) {

        if (
            allContacts[i].name.toLowerCase().includes(searchValue) ||

            allContacts[i].phone.toLowerCase().includes(searchValue) ||

            allContacts[i].email.toLowerCase().includes(searchValue)
        ) {

            searchResult.push(allContacts[i]);

        }
    }

    displayContacts(searchResult);

});



document.getElementById("addContactBtn").addEventListener("click", function () {
    resetForm();
});

saveBtn.addEventListener("click", function () {
    addContact();
});

updateBtn.addEventListener("click", function () {
    updateContact();
});



modalElement.addEventListener("hidden.bs.modal", function () {
    resetForm();
});


displayAll();
