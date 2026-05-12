let btnAdd = document.querySelector(".purple-btn")
let myModel = document.getElementById("myModel")
let closeMark = document.querySelector(".box .new-top .btn")
let nameContactInput = document.getElementById("name")
let phoneNumberInput = document.getElementById("PhoneNumber")
let emailAddressInput = document.getElementById("email")
let addressContactInput = document.getElementById("address")
let groupContactInput = document.getElementById("group")
let notesContactInput = document.getElementById("notes")
let photoInput =document.getElementById("photoInput")
let isFavInput = document.getElementById("Favorite")
let isEmgInput = document.getElementById("Emergency")
let x;
let searchInput = document.getElementById("searchTest")
let btnSave = document.getElementById("btnSave")
let btnCancel = document.getElementById("btnCancel")
let btnUpdate = document.getElementById("btnupdate")
let hideDiv = document.querySelector(".ffirst")
let hidDiv = document.querySelector(".ffirst1")
let hideTwo = document.querySelector(".hideTwo")
let currentIndex = 0
let contactList = []
if (localStorage.getItem("contactContainer") != null) {
    contactList = JSON.parse(localStorage.getItem("contactContainer"))
    displayContact()
    topDate()
}

btnAdd.addEventListener("click", function (e) {
    myModel.classList.remove("d-none")
})
closeMark.addEventListener("click", function (e) {
    myModel.classList.add("d-none")
})


function addContact() {
    if(validation(nameContactInput)&& validation(phoneNumberInput))
    {
    let contact = {
        name: nameContactInput.value.trim(),
        phone: phoneNumberInput.value,
        email: emailAddressInput.value.trim(),
        address: addressContactInput.value.trim(),
        group: groupContactInput.value.trim(),
        notes: notesContactInput.value.trim(),
        isFavorite: isFavInput.checked,
        isEmergency: isEmgInput.checked
    }
    contactList.push(contact)
    localStorage.setItem("contactContainer", JSON.stringify(contactList))
    displayContact()
    topDate()
    clearContact()
    myModel.classList.add("d-none")
Swal.fire({
    icon: "success",
    title: "Added!",
    text: "Contact has been added successfully.",
    showConfirmButton: false,
    timer: 1500
});
    }
    else if(!validation(nameContactInput))
    {
        Swal.fire({
  title: "Invalid Name",
  text: "Name should contain only letters and spaces (2-50 characters)",
  icon: "error"
});
    }

    else if(!validation(phoneNumberInput))
    {
        Swal.fire({
  title: "Invalid Phone",
  text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
  icon: "error"
});
    }

    else if(!validation(emailAddressInput))
    {
        Swal.fire({
  title: "Invalid Email",
  text: "Please enter a valid email address",
  icon: "error"
});
    }
}

btnSave.addEventListener("click", function () {
    addContact()
})
btnCancel.addEventListener("click", function () {
       myModel.classList.add("d-none")

})

function displayContact() {
    let catona = ""
    for (let i = 0; i < contactList.length; i++) {
        x = i;
        let term = searchInput.value.trim()
        if (contactList[i].name.toLowerCase().includes(term.toLowerCase()) || contactList[i].phone.includes(term) || contactList[i].email.toLowerCase().includes(term.toLowerCase())) {
            catona += getCartona(i)
        }
    }

    if(catona ==="")
    {
 document.getElementById("demoCartona").innerHTML = `
                     <div class="hideTwo test-2 d-flex flex-column align-items-center justify-content-center">
                        <div class="takeBg  rounded-4 d-flex align-items-center justify-content-center mb-3">
                            <i class="fa-solid fa-address-book fs-3" style="color: #d1d5dc;"></i>
                        </div>
                        <pv class="m-0 para-1 fw-semibold">No contacts found</pv>
                        <p class="m-0 para-2 fw-semibold">Click "Add Contact" to get started</p>
                    </div>
 `
    }
    else
    {
document.getElementById("demoCartona").innerHTML = catona;
    updateFavRight()
    updateEmgRight()
    }

    
}

function updateFavRight() {
    let favContainer = "";
    for (let i = 0; i < contactList.length; i++) {
        if (contactList[i].isFavorite === true) {
            favContainer += `<div class=" mb-2 inner-bottom d-flex justify-content-between align-items-center">
                                    <div class="d-flex align-items-center column-gap-2">
                                        <div class="text-white  fw-bold">
                             ${(contactList[i].name.split(" ").filter(n => n !== "").map(n => n[0].toUpperCase())).join("").slice(0,2)}
                                        </div>
                                        <div>
                                            <h4 class="m-0">${contactList[i].name}</h4>
                                            <p class="testt m-0">${contactList[i].phone}</p>
                                        </div>
                                    </div>
                                    <a href="#"
                                        class="tel-1 my-tel-change d-flex justify-content-center align-items-center">
                                        <i class="fa-solid fa-phone"></i>
                                    </a>
                                </div> `

        }
    }
    if (favContainer === "") {
        document.getElementById("favRight").innerHTML = `<div id="noFav" class="ffirst d-flex justify-content-center align-items-center did">
                 <p>No favorites yet</p>
            </div>`
    }
    else {
        document.getElementById("favRight").innerHTML = favContainer;
    }
}

function updateEmgRight() {
    let emgContainer = ""
    for (let i = 0; i < contactList.length; i++) {
        if (contactList[i].isEmergency === true) {
            emgContainer += ` <div class="mb-2 inner-bottom d-flex justify-content-between align-items-center">
                                    <div class="d-flex align-items-center column-gap-2">
                                        <div class="text-white fw-bold">
                             ${(contactList[i].name.split(" ").filter(n => n !== "").map(n => n[0].toUpperCase())).join("").slice(0,2)}
                                        </div>
                                        <div>
                                            <h4 class="m-0">${contactList[i].name}</h4>
                                            <p class="testt m-0">${contactList[i].phone}</p>
                                        </div>
                                    </div>
                                    <a href="#"
                                        class="my-tel-change tel-2 d-flex justify-content-center align-items-center">
                                        <i class="fa-solid fa-phone"></i>
                                    </a>
                                </div>
            `
        }
    }
    if (emgContainer === "") {
        document.getElementById("emgRight").innerHTML = `  <div class="ffirst1 d-flex justify-content-center align-items-center did">
                                <p>No emergency contacts</p>
                            </div>`
    }
    else {
        document.getElementById("emgRight").innerHTML = emgContainer;

    }

}

function clearContact() {
    nameContactInput.value = ""
    phoneNumberInput.value = ""
    emailAddressInput.value = ""
    addressContactInput.value = ""
    groupContactInput.value = ""
    notesContactInput.value = ""
    isFavInput.checked = false
    isEmgInput.checked = false
    nameContactInput.classList.remove("is-valid","is-invalid")
    emailAddressInput.classList.remove("is-valid","is-invalid")
    phoneNumberInput.classList.remove("is-valid","is-invalid")
}

function deleteContact(index) {

Swal.fire({
  title: "Delete Contact?",
  text: "Are you sure you want to delete noha hesham? This action cannot be undone.",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed)
  {
    contactList.splice(index, 1)
    localStorage.setItem("contactContainer", JSON.stringify(contactList))
        if(contactList.length === 0) {
        document.getElementById("demoCartona").innerHTML = ""
        document.getElementById("favRight").innerHTML = `
            <div class="ffirst d-flex justify-content-center align-items-center did">
                <p>No favorites yet</p>
            </div>`
        document.getElementById("emgRight").innerHTML = `
            <div class="ffirst1 d-flex justify-content-center align-items-center did">
                <p>No emergency contacts</p>
            </div>`
         }
    displayContact()
    topDate()

     Swal.fire({
    title: "Deleted!",
    text: "Contact has been deleted.",
    icon: "success",
        showConfirmButton: false,
    timer: 1500
  });
  }
});


}

searchInput.addEventListener("input", function () {
    displayContact()
})

function setContact(index) {
    currentIndex = index
    myModel.classList.remove("d-none")
    nameContactInput.value = contactList[index].name
    phoneNumberInput.value = contactList[index].phone
    emailAddressInput.value = contactList[index].email
    addressContactInput.value = contactList[index].address
    groupContactInput.value = contactList[index].group
    notesContactInput.value = contactList[index].notes
    isFavInput.checked = contactList[index].isFavorite,
    isEmgInput.checked = contactList[index].isEmergency
    btnSave.classList.add("d-none")
    btnUpdate.classList.remove("d-none")
}

btnUpdate.addEventListener("click", function () {
    updateContact()
})

function updateContact() {
    let contact = {
        name: nameContactInput.value.trim(),
        phone: phoneNumberInput.value,
        email: emailAddressInput.value.trim(),
        address: addressContactInput.value.trim(),
        group: groupContactInput.value.trim(),
        notes: notesContactInput.value.trim(),
        isFavorite: isFavInput.checked,
        isEmergency: isEmgInput.checked
    }
    contactList.splice(currentIndex, 1, contact)
    localStorage.setItem("contactContainer", JSON.stringify(contactList))
    displayContact()
    clearContact()
    btnSave.classList.remove("d-none")
    btnUpdate.classList.add("d-none")
    myModel.classList.add("d-none")
                Swal.fire({
  icon: "success",
  title: "Updated!",
  text: "Contact has been updated successfully.",
      showConfirmButton: false,
    timer: 1500
});
}

function getCartona(i) {
    return `<div class="con col-lg-6">
             <div class="inner-22">
                <div class="ttop">
                    <div class="d-flex align-items-center mb-2">
                        <div class="position-relative lefty d-flex justify-content-center align-items-center me-3 text-white fw-bold">
                             ${(contactList[i].name.split(" ")).filter(n => n !== "").map(n => n[0].toUpperCase()).join("").slice(0,2)}
                             <div class="twin position-absolute plus-star ${contactList[i].isFavorite ? '' : 'd-none'}" id="brokenStar-${i}"><i class="fa-solid fa-star" style="color: rgb(255, 255, 255);"></i></div>
                             <div class="twin position-absolute plus-heart ${contactList[i].isEmergency ? '' : 'd-none'}" id="brokenHeart-${i}"><i class="fa-solid fa-heart-pulse" style="color: rgb(255, 255, 255);"></i></div>
                        </div>
                                        <div class="righty d-flex flex-column">
                                            <h3 class="fw-bold">${contactList[i].name}</h3>
                                            <div class="d-flex ">
                                                <div
                                                    class="me-2 rounded-2 take d-flex justify-content-center align-items-center">
                                                    <i class="fa-solid fa-phone" style="color: #155dfc;"></i></div>
                                                <span class="num">${contactList[i].phone}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="share d-flex flex-column row-gap-2 mb-2">
                                        <div class="d-flex align-items-center">
                                        ${contactList[i].email ?` <div
                                                class=" tak-2 d-flex justify-content-center align-items-center rounded-2 me-2">
                                                <i class="fa-solid fa-envelope" style="color: #7f22fe;"></i>
                                            </div>`: ""}

                                            <span>${contactList[i].email}</span>
                                        </div>
                                        <div class="${contactList[i].address ? "" : 'd-none'} d-flex align-items-center">
                                              <div class=" tak-3 d-flex justify-content-center align-items-center rounded-2 me-2">
                                                <i class="fa-solid fa-location-dot" style="color: #009966;"></i>
                                              </div>
                                            <span>${contactList[i].address}</span>
                                        </div>
                                    </div>
                                    <div class="my-2">
                                        <span class="friends ${contactList[i].group === 'Friends' ? '' : 'd-none'}">Friends</span>
                                        <span class="work ${contactList[i].group === 'Work' ? '' : 'd-none'}">work</span>
                                        <span class="school ${contactList[i].group === 'School' ? '' : 'd-none'}">school</span>
                                        <span class="other ${contactList[i].group === 'Other' ? '' : 'd-none'}">other</span>
                                        <span class="family ${contactList[i].group === 'Family' ? '' : 'd-none'}">family</span>
                                        <span class="emergency ${contactList[i].isEmergency ? '' : 'd-none'}" id="myDivEmg-${i}"><i class="fa-solid fa-heart-pulse"></i>Emergency</span>
                                    </div>
                                </div>
                                <div class="foot">
                                    <div class="inner d-flex justify-content-between">
                                        <div class="d-flex column-gap-2">
                                        <button class="btn tel-final">  
                                              <i class="fa-solid fa-phone" style="color: #009966;"></i> 
                                        </button> 
                                        ${contactList[i].email ?`                                             <button class="btn envelope">
                                             <i class="fa-solid fa-envelope"></i>
                                            </button>`: ""}

                                        </div>
                                        <div>

                                            <button class="btn ${contactList[i].isFavorite ? '' : 'd-none'} starTwo" onclick="notFavChange(${i})" id="starTwo-${i}">
                                                <i class="fa-solid fa-star" style="color: #ffb900;"></i>
                                            </button>
                                            <button class="btn ${contactList[i].isFavorite ? 'd-none' : ''} starOne one" onclick="favChange(${i})" id="starOne-${i}">
                                                <i class="fa-regular fa-star"></i>
                                            </button>

                                            <button class="btn ${contactList[i].isEmergency ? '' : 'd-none'}  heartTwo" onclick="notEmergencyChange(${i})"  id="heartTwo-${i}">
                                                <i class="fa-solid fa-heart-pulse" style="color: #ff2056;"></i>
                                            </button>
                                             <button class="btn ${contactList[i].isEmergency ? 'd-none' : ''} heartOne one" onclick="emergencyChange(${i})" id="heartOne-${i}">
                                                <i class="fa-regular fa-heart"></i>
                                            </button>
                                            <button class="btn pen" onclick="setContact(${i})">
                                                <i class="fa-solid fa-pen"></i>
                                            </button>
                                            <button class="btn trash" onclick="deleteContact(${i})">
                                                <i class="fa-solid fa-trash" id="trash"></i>
                                            </button>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
`
}

function topDate() {
    totalCount = contactList.length;
    let topCartona = ""
    let favCount = 0;
    let emgCount = 0;
    for (let i = 0; i < contactList.length; i++) {
        if (contactList[i].isFavorite === true) {
            favCount++
        }
        if (contactList[i].isEmergency === true) {
            emgCount++
        }
    }
    topCartona += ` <div class="col-6 col-md-4">
                    <div class="inner d-flex rounded-4 px-3 py-2 align-items-center">
                        <div class="smallBoxi my-blue d-flex justify-content-center align-items-center">
                            <i class="fa-solid fa-users" style="color: hsl(0, 0%, 100%);"></i>
                        </div>
                        <div class="d-flex flex-column">
                            <p class="para-1 m-0">TOTAL</p>
                            <p class="para-2 fw-bold">${totalCount}</p>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-4">
                    <div class="inner d-flex rounded-4 px-3 py-2 align-items-center">
                        <div class="smallBoxi my-yellow d-flex justify-content-center align-items-center">
                            <i class="fa-solid fa-star" style="color: hsl(0, 0%, 100%);"></i>
                        </div>
                        <div class="d-flex flex-column">
                            <p class="para-1 m-0">FAVORITES</p>
                            <p class="para-2 fw-bold">${favCount}</p>
                        </div>
                    </div>
                </div>
                <div class="col-6 col-md-4">
                    <div class="inner d-flex rounded-4 px-3 py-2 align-items-center">
                        <div class="smallBoxi my-bink d-flex justify-content-center align-items-center">
                            <i class="fa-solid fa-heart-pulse" style="color: hsl(0, 0%, 100%);"></i>
                        </div>
                        <div class="d-flex flex-column">
                            <p class="para-1 m-0">EMERGENCY</p>
                            <p class="para-2 fw-bold">${emgCount}</p>
                        </div>
                    </div>
                </div>
        `
    document.getElementById("topDate").innerHTML = topCartona
}

function emergencyChange(index) {
    contactList[index].isEmergency = true;
    document.getElementById(`heartTwo-${index}`).classList.remove("d-none")
    document.getElementById(`heartOne-${index}`).classList.add("d-none")
    document.getElementById(`brokenHeart-${index}`).classList.remove("d-none")
    document.getElementById(`myDivEmg-${index}`).classList.remove("d-none")
    localStorage.setItem("contactContainer", JSON.stringify(contactList))
    updateEmgRight()
    topDate()
}

function notEmergencyChange(index) {
    contactList[index].isEmergency = false;
    document.getElementById(`heartTwo-${index}`).classList.add("d-none")
    document.getElementById(`heartOne-${index}`).classList.remove("d-none")
    document.getElementById(`brokenHeart-${index}`).classList.add("d-none")
        document.getElementById(`myDivEmg-${index}`).classList.add("d-none")
    localStorage.setItem("contactContainer", JSON.stringify(contactList))
    updateEmgRight()
    topDate()
}

function favChange(index) {
    contactList[index].isFavorite = true;
    document.getElementById(`starTwo-${index}`).classList.remove("d-none")
    document.getElementById(`starOne-${index}`).classList.add("d-none")
    document.getElementById(`brokenStar-${index}`).classList.remove("d-none")
    localStorage.setItem("contactContainer", JSON.stringify(contactList))
    updateFavRight()
    topDate()
}

function notFavChange(index) {
    contactList[index].isFavorite = false;
    document.getElementById(`starTwo-${index}`).classList.add("d-none");
    document.getElementById(`starOne-${index}`).classList.remove("d-none");
    document.getElementById(`brokenStar-${index}`).classList.add("d-none");
    localStorage.setItem("contactContainer", JSON.stringify(contactList));
    updateFavRight()
    topDate()
}

nameContactInput.addEventListener("input",function()
{
    validation(this)
})
phoneNumberInput.addEventListener("input",function()
{
    validation(this)
})
emailAddressInput.addEventListener("input",function()
{
    validation(this)
})

function validation(element)
{
    let regex={
        name: /^[\u0600-\u06FF a-zA-Z]{2,50}$/,
        PhoneNumber: /^(010|011|012|015)[0-9]{8}$/,
        email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    }
let text=element.value
if(regex[element.id].test(text))
{
element.classList.add("is-valid")
element.classList.remove("is-invalid")
element.nextElementSibling.classList.add("d-none")
return true
}
else
{
element.classList.remove("is-valid")
element.classList.add("is-invalid")
element.nextElementSibling.classList.remove("d-none")
return false

}
}