const url1 = "https://fakestoreapi.com/products";
const url2 = "https://dummyjson.com/products";
const url3 = "https://fakestoreapi.samuelsson.sh/products";

document.addEventListener("DOMContentLoaded", getData());

const listOfProducts = new Array();

async function getData() {
  fetch(url2)
    .then((response) => response.json())
    .then((data) => {
      const products = data.products || data;
      products.forEach((element) => listOfProducts.push(element));

      if (document.getElementById("cardrow")) {
        loadHomepage();
      }
      if (document.getElementById("basket-content")) {
        loadBasket();
      }
      if(document.getElementById("order-text")) {
        loadConfirmationPage();
      }
    });
}

function loadHomepage() {
  let output = "";
  listOfProducts.forEach((element) => {
    output += `
            <div class="col mb-5">
                <div class="card h-100">
                    <!-- Product image-->
                    <img class="card-img-top" style="object-fit: contain" src="${element.image || element.images[0]}" alt="${element.title}" height="300"/>
                    <!-- Product details-->
                    <div class="card-body p-4">
                        <div class="text-center">
                            <!-- Product name-->
                            <h5 class="fw-bolder">${element.title}</h5>
                            <!-- Product price-->
                            ${element.price} $
                        </div>
                    </div>
                    <!-- Product actions-->
                    <div class="card-footer p-4 pt-0 border-top-0 bg-transparent">
                        <div class="text-center"><button onclick="getProductID(${element.id})" class="btn btn-outline-kademina mt-auto" id="${element.id}">Lägg till i Varukorg</button></div>
                    </div>
                </div>
            </div>`;
  });

  document.getElementById("cardrow").innerHTML = output;
  console.log(listOfProducts);
}

function deleteBasket(){
  let itemArray = []
  let amountsArray = [];
  localStorage.setItem("basketItems", JSON.stringify(itemArray));
  localStorage.setItem("itemAmounts", JSON.stringify(amountsArray));
  loadBasket();
  document.getElementById("clear-basket").setAttribute("hidden", true);
}

function getProductID(id) {
  if (localStorage.getItem("basketItems") === null) {
    let itemArray = [];

    itemArray.push(id);

    localStorage.setItem("basketItems", JSON.stringify(itemArray));
  } else {
    let itemArray = JSON.parse(localStorage.getItem("basketItems"));

    if (!itemArray.includes(id)) {
      itemArray.push(id);
    }

    localStorage.setItem("basketItems", JSON.stringify(itemArray));
  }

  if (localStorage.getItem("itemAmounts") === null) {
    let amountsArray = [1];

    localStorage.setItem("itemAmounts", JSON.stringify(amountsArray));
  } else {
    let itemArray = JSON.parse(localStorage.getItem("basketItems"));
    let amountsArray = JSON.parse(localStorage.getItem("itemAmounts"));

    if (itemArray.length > amountsArray.length) {
      amountsArray.push(1);
    } else {
      amountsArray[itemArray.indexOf(id)]++;
    }

    localStorage.setItem("itemAmounts", JSON.stringify(amountsArray));
  }

  console.log(localStorage.getItem("basketItems"));
  console.log(localStorage.getItem("itemAmounts"));
}

function loadBasket() {

  let itemArray = JSON.parse(localStorage.getItem("basketItems"));
  let amountsArray = JSON.parse(localStorage.getItem("itemAmounts"));

  let output = "";
  let sumValue = 0;

  for (i = 0; i < itemArray.length; i++) {
    let product = listOfProducts.find((e) => e.id === itemArray[i]);
    console.log(product);
    sumValue += product.price * amountsArray[i];
    output += `
            <div class="col mb-5">
                <div class="card h-100">
                    <!-- Product image-->
                    <img class="card-img-top" style="object-fit: contain" src="${product.image || product.images[0]}" alt="${product.title}" height="300"/>
                    <!-- Product details-->
                    <div class="card-body p-4">
                        <div class="text-center">
                            <!-- Product name-->
                            <h5 class="fw-bolder">${product.title}</h5>
                            <!-- Product price-->
                            ${product.price * amountsArray[i]} $
                            <!-- Button actions-->
                        </div>
                    </div>
                
                    <!-- Product actions-->
                    <div class="card-footer p-4 pt-0 border-top-0 bg-transparent text-center">
                              <div class="text-center btn-group">
                                <button onclick="alterAmount(${product.id}, 'decrease')" class="btn btn-outline-kademina mt-auto" id="${product.id}"><</button>
                                <button class="btn btn-outline-kademina mt-auto" id="${product.id}">${amountsArray[i]}</button>
                                <button onclick="alterAmount(${product.id}, 'increase')" class="btn btn-outline-kademina mt-auto" id="${product.id}">></button>
                              </div>
                    </div>
                    <div class="card-footer p-4 pt-0 border-top-0 bg-transparent text-center">
                      <button type="button" onclick="deleteItem(${product.id})" class="btn btn-dark">Ta Bort</button>
                    </div>
                    <div class="card-footer p-4 pt-0 border-top-0 bg-transparent text-center">

                    </div>
                </div>
            </div>`;
  }
  document.getElementById("basket-content").innerHTML = output;

  document.getElementById("total-price").innerHTML = `Totalt Pris:  ${(sumValue).toFixed(2)}$`;

  localStorage.setItem("konstnad", `Totalt Pris:  ${(sumValue).toFixed(2)}$`);
}

function deleteItem(id){
  let itemArray = JSON.parse(localStorage.getItem("basketItems"));
  let amountsArray = JSON.parse(localStorage.getItem("itemAmounts"));

  const loop = itemArray.length;

  for (let i = 0; i < loop; i++){
    if(itemArray[i] == id){
      itemArray.splice(i,1);
      amountsArray.splice(i,1);
      break;
    }
  }

  localStorage.setItem("basketItems", JSON.stringify(itemArray));
  localStorage.setItem("itemAmounts", JSON.stringify(amountsArray));
  loadBasket();

}

function alterAmount(id, action) {
  let itemArray = JSON.parse(localStorage.getItem("basketItems"));
  let amountsArray = JSON.parse(localStorage.getItem("itemAmounts"));

  const loop = itemArray.length;

  for (let i = 0; i < loop; i++) {
    if (itemArray[i] == id) {
      if (action === "increase") {
        amountsArray[i]++;
      } else {
        if (amountsArray[i] > 1) {
          amountsArray[i]--;
        } else {
          itemArray.splice(i, 1);
          amountsArray.splice(i, 1);
          localStorage.setItem("basketItems", JSON.stringify(itemArray));
        }
      }
    }
  }

  localStorage.setItem("itemAmounts", JSON.stringify(amountsArray));
  loadBasket();
}

if (document.getElementById("basket-form")) {
  document.getElementById("order").addEventListener("click", (e) => {
    e.preventDefault();

    const fName = document.getElementById("name");
    const fNumber = document.getElementById("number");
    const fEmail = document.getElementById("email");
    const fStreet = document.getElementById("street");
    const pNumber = document.getElementById("postnumber");
    const fRegion = document.getElementById("region");

    const divName = document.getElementById("nameError");
    const divNumber = document.getElementById("phoneError");
    const divEmail = document.getElementById("emailError");
    const divStreet = document.getElementById("streetError");
    const divPost = document.getElementById("postError");
    const divRegion = document.getElementById("regionError");

    const phoneNumberExpression = /^[0-9()\-]{1,20}$/;
    const phoneRegex = new RegExp(phoneNumberExpression);

    const postNumberExpression = /^\d{3}\s?\d{2}$/;
    const postRegex = new RegExp(postNumberExpression);

    let isValidated = true;

    if (
      !fName.value ||
      !fNumber.value ||
      !fEmail.value ||
      !fStreet.value ||
      !pNumber.value ||
      !fRegion.value
    ) {
      alert("Var god och fyll i alla fält i formuläret");
    }

    if (fName.value.length < 3 || fName.value.length > 50) {
      inputHasError(fName, divName, "Ogiltigt Namn")
      isValidated = false;
    } else {
      inputIsValid(fName);
    }

    if (!fNumber.value.match(phoneRegex)) {
      inputHasError(fNumber, divNumber, "Telefonnummer får innehålla siffror, bindestreck och parenteser. Max 20 tecken.")
      isValidated = false;
    } else {
      inputIsValid(fNumber);
    }

    if (fEmail.value.indexOf("@") == -1 || fEmail.value.length > 50) {
      inputHasError(fEmail, divEmail, "E-postadressen måste innehålla @ och max 50 tecken")
      isValidated = false;
    } else {
      inputIsValid(fEmail);
    }

    if (fStreet.value.length < 3 || fStreet.value.length > 50) {
      inputHasError(fStreet, divStreet, "Gatuadressen måste innerhålla Minst 2 tecken och Max 50 tecken")
      isValidated = false;
    } else {
      inputIsValid(fStreet);
    }

    if (!pNumber.value.match(postRegex)) {
      inputHasError(pNumber, divPost, "Postnummer måste vara exakt 5 siffror")
      isValidated = false;
    } else {
      inputIsValid(pNumber);
    }

    if (fRegion.value.length < 3 || fRegion.value.length >= 20) {
      inputHasError(fRegion, divRegion, "Orten måste innehålla minnst 2 tecken och Max 20 tecken")
      isValidated = false;
    } else {
      inputIsValid(fRegion);
    }

    if (isValidated) {
        localStorage.setItem("namn", fName.value)
        localStorage.setItem("address", fStreet.value)
        localStorage.setItem("postnummer", pNumber.value)
        localStorage.setItem("ort", fRegion.value)
        localStorage.setItem("nummer", fNumber.value)
        localStorage.setItem("mail", fEmail.value)
        window.location.assign("confirmation.html");
    }
  });
}

function inputIsValid(input){
  input.classList.remove("is-invalid");
  input.classList.add("is-valid");
}

function inputHasError(inputField, errorField, errorMessage){
  inputField.classList.add("is-invalid");
  inputField.classList.remove("mb4");
  errorField.innerHTML = errorMessage;
  setTimeout(() => {errorField.innerHTML = ""; inputField.classList.add("mb-4");}, 3000);
}


function loadConfirmationPage(){
    const namn = localStorage.getItem("namn")
    const address = localStorage.getItem("address")
    const postnummer = localStorage.getItem("postnummer")
    const ort = localStorage.getItem("ort")
    const nummer = localStorage.getItem("nummer")
    const mail = localStorage.getItem("mail")
    const kostnad = localStorage.getItem("konstnad")

    document.getElementById("order-text").innerHTML = `
        <h1 class="fw-bolder">Tack för din beställning!</h1>
        <p class="lead fw-normal text-white mb-0">Ordernummer: #${Math.floor(Math.random() * 1000)}</p>
        <p class="text-white">
        Namn: ${namn} <br>
        Address: ${address}, ${postnummer}, ${ort} <br>
        Telefonnummer: ${nummer} <br>
        Email: ${mail} <br>
        Kostnad: ${kostnad} <br>  
        </p>`;
    localStorage.clear();
}