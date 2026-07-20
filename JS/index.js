//! Variables
var fullNameInput = document.getElementById("fullName");
var phoneNumber = document.getElementById("phoneNumber");
var emailAddress = document.getElementById("emailAddress");
var address = document.getElementById("address");
var group = document.getElementById("group");
var notes = document.getElementById("notes");
var isFavorite = document.getElementById("isFavorite");
var isEmergency = document.getElementById("isEmergency");
var contactsList = document.getElementById("contactsList");
var totalContacts = document.getElementById("total");
var favoritesCount = document.getElementById("favoriteCount");
var emergencyCount = document.getElementById("Emer-count");
var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");

//! function-add
var allContact = [];
if (localStorage.getItem("contacts")) {
  allContact = JSON.parse(localStorage.getItem("contacts"));
  display();
}
function addContact() {
  var contact = {
    fullName: fullNameInput.value,
    phoneNumber: phoneNumber.value,
    email: emailAddress.value,
    address: address.value,
    group: group.value,
    notes: notes.value,
    Favorite: isFavorite.checked,
    Emergency: isEmergency.checked,
  };
  allContact.push(contact);

  localStorage.setItem("contacts", JSON.stringify(allContact));
  close();
  Swal.fire({
    title: "succesfully!",
    text: "You clicked the button!",
    icon: "success",
  });
  clear();
  display();
}
//! function clear
function clear() {
  fullNameInput.value = null;
  phoneNumber.value = null;
  emailAddress.value = null;
  address.value = null;
  group.value = null;
  notes.value = null;
  isFavorite = false;
  isEmergency = false;
}

//! function display
function display() {
  if (allContact.length === 0) {
    contactsList.innerHTML = `
    <div class= "col-12">
    <p class= "alert alert-warning text-center text-danger">
    No contacts found
    </p>
    </div>
    
    
    `;
    return;
  }
  var add = "";
  var favTotal = 0;
  var emgTotal = 0;
  var favList = "";
  var emgList = "";
  for (var i = 0; i < allContact.length; i++) {
    if (allContact[i].Favorite) {
      favTotal++;
      favList += `
        <div class="contact-fav p-3" id="favoritesList">
                <!--! favorite item -->
                <div
                  class="fav-item d-flex align-items-center justify-content-between"
                >
                  <div class="d-flex align-items-center">
                    <div class="fav-avatar bg-primary">${allContact[i].fullName.charAt(0)}</div>
                    <div class="fav-info">
                      <h4 class="m-0">${allContact[i].fullName}</h4>
                      <p class="m-0 text-muted">${allContact[i].phoneNumber}</p>
                    </div>
                  </div>
                  <div class="fav-phone-icon">
                    <i class="fa-solid fa-phone"></i>
                  </div>
                </div>
         </div>
        
        `;
    }
    if (allContact[i].Emergency) {
      emgTotal++;
      emgList += `
        <div class="contact-emergency p-3" id="emergencyList">
                <!--! emergency item -->
                <div
                  class="fav-item d-flex align-items-center justify-content-between"
                >
                  <div class="d-flex align-items-center">
                    <div class="fav-avatar bg-danger">${allContact[i].fullName.charAt(0)}</div>
                    <div class="fav-info">
                      <h4 class="m-0">${allContact[i].fullName}</h4>
                      <p class="m-0 text-muted">${allContact[i].phoneNumber}</p>
                    </div>
                  </div>
                  <div class="fav-phone-icon">
                    <i class="fa-solid fa-phone"></i>
                  </div>
                </div>
        </div>
        
        `;
    }
    add += `
    <div class="col-12 col-md-6 mb-3">
                <div class="contact-card rounded-3 p-3">
                  <!--! upper (avatar - name) -->
                  <div class="contact-head d-flex align-items-center mb-3">
                            <div class="avatar bg-primary position-relative">
                    ${allContact[i].fullName.split(" ")[0].charAt(0)}${allContact[i].fullName.split(" ")[0].charAt(1)}
                    ${
                      allContact[i].Favorite
                        ? `<span class="badge-star"><i class="fa-solid fa-star"></i></span>`
                        : ""
                    }
                    ${
                      allContact[i].Emergency
                        ? `<span class="badge-heart"><i class="fa-solid fa-heart"></i></span>`
                        : ""
                    }
                     </div>
                    <div class="contact-info">
                      <h3 class="m-0">${allContact[i].fullName}</h3>
                    </div>
                  </div>

                  <!--! details -->
                  <div class="contact-details mb-3">
                    <div class="detail-row d-flex align-items-center mb-2">
                      <i class="fa-solid fa-phone text-primary"></i>
                      <span>${allContact[i].phoneNumber}</span>
                    </div>
                    <div class="detail-row d-flex align-items-center mb-2">
                      <i class="fa-solid fa-envelope text-primary"></i>
                      <span>${allContact[i].email}</span>
                    </div>
                    <div class="detail-row d-flex align-items-center mb-2">
                      <i class="fa-solid fa-location-dot text-success"></i>
                      <span>${allContact[i].address}</span>
                    </div>
                  </div>

                  <!--! tags -->
                    <div class="contact-tags mb-3">
                    <span class="tag tag-family">${allContact[i].group}</span>
                    ${allContact[i].Favorite ? `<span class="tag tag-favorite"> <i class="fa-solid fa-star"></i> Favorite </span>` : ""}
                    ${allContact[i].Emergency ? `<span class="tag tag-emergency"> <i class="fa-solid fa-heart-pulse"></i> Emergency </span>` : ""}
                    </div>

                  <!--! actions -->
                  <div
                    class="contact-actions d-flex gap-5 justify-content-center border-top pt-3"
                  >
                    <i class="fa-solid fa-phone text-success"></i>
                    <i class="fa-solid fa-envelope text-primary"></i>
                    <i class="fa-${allContact[i].Favorite ? "solid" : "regular"} fa-star ${allContact[i].Favorite ? "text-warning" : ""}" onclick="favtoggle(${i})"></i>
                    <i class="fa-${allContact[i].Emergency ? "solid" : "regular"} fa-heart ${allContact[i].Emergency ? "text-danger" : ""}" onclick= "emgtoggle(${i})"></i>
                    <i class="fa-solid fa-pen text-secondary" onclick="updateContact(${i})" data-bs-toggle="modal" data-bs-target="#addContactModal"></i>
                    <i class="fa-solid fa-trash text-danger" onclick="deleteContact(${i})"></i>
                  </div>
                </div>
              </div>
    
    
    
    
    
    `;
  }
  contactsList.innerHTML = add;
  totalContacts.innerHTML = allContact.length;
  favoritesCount.innerHTML = favTotal;
  emergencyCount.innerHTML = emgTotal;
  favoritesList.innerHTML = favList;
  emergencyList.innerHTML = emgList;
}

//! Delete Function

function deleteContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      allContact.splice(index, 1);

      display();

      localStorage.setItem("contacts", JSON.stringify(allContact));
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
}
//////////////////////////!
var addBtn = document.getElementById("saveContactBtn");
var editBtn = document.getElementById("updateContactBtn");

//! update function
var currentIndex = 0;
function updateContact(index) {
  fullNameInput.value = allContact[index].fullName;
  phoneNumber.value = allContact[index].phoneNumber;
  emailAddress.value = allContact[index].email;
  address.value = allContact[index].address;
  group.value = allContact[index].group;
  notes.value = allContact[index].notes;
  isFavorite.checked = allContact[index].Favorite;
  isEmergency.checked = allContact[index].Emergency;
  addBtn.classList.add("d-none");
  editBtn.classList.remove("d-none");
  currentIndex = index;
}
function update() {
  var contact = {
    fullName: fullNameInput.value,
    phoneNumber: phoneNumber.value,
    email: emailAddress.value,
    address: address.value,
    group: group.value,
    notes: notes.value,
    Favorite: isFavorite.checked,
    Emergency: isEmergency.checked,
  };
  allContact.splice(currentIndex, 1, contact);
  close();
  Swal.fire({
    title: "updated!",
    text: "You clicked the button!",
    icon: "success",
  });
  display();
  localStorage.setItem("contacts", JSON.stringify(allContact));
}
function close() {
  var modal = document.getElementById("addContactModal");
  var bootstrapModel = bootstrap.Modal.getInstance(modal);
  bootstrapModel.hide();
}

//! toggle function
function favtoggle(index) {
  allContact[index].Favorite = !allContact[index].Favorite;
  display();
  localStorage.setItem("contacts", JSON.stringify(allContact));
}
function emgtoggle(index) {
  allContact[index].Emergency = !allContact[index].Emergency;
  display();
  localStorage.setItem("contacts", JSON.stringify(allContact));
}

//! validation
fullNameInput.addEventListener("input", function () {
  var nameRegex = /^[a-zA-Z ]{3,}$/;
  if (!nameRegex.test(fullNameInput.value)) {
    fullNameInput.classList.add("is-invalid");
  } else {
    fullNameInput.classList.remove("is-invalid");
    fullNameInput.classList.add("is-valid");
  }
});
phoneNumber.addEventListener("input", function () {
  var phoneRegex = /^01[0-9]{9}$/;
  if (!phoneRegex.test(phoneNumber.value)) {
    phoneNumber.classList.add("is-invalid");
  } else {
    phoneNumber.classList.remove("is-invalid");
    phoneNumber.classList.add("is-valid");
  }
});
emailAddress.addEventListener("input", function () {
  var emailRegex = /^\S+@\S+\.\S+$/;
  if (!emailRegex.test(emailAddress.value)) {
    emailAddress.classList.add("is-invalid");
  } else {
    emailAddress.classList.remove("is-invalid");
    emailAddress.classList.add("is-valid");
  }
});
address.addEventListener("input", function () {
  var addressRegex = /^.{3,}$/;
  if (!addressRegex.test(address.value)) {
    address.classList.add("is-invalid");
  } else {
    address.classList.remove("is-invalid");
    address.classList.add("is-valid");
  }
});
group.addEventListener("input", function () {
  var groupRegex = /^.+$/;
  if (!groupRegex.test(group.value)) {
    group.classList.add("is-invalid");
  } else {
    group.classList.remove("is-invalid");
    group.classList.add("is-valid");
  }
});
notes.addEventListener("input", function () {
  var notesRegex = /^.{3,}$/;
  if (!notesRegex.test(notes.value)) {
    notes.classList.add("is-invalid");
  } else {
    notes.classList.remove("is-invalid");
    notes.classList.add("is-valid");
  }
});