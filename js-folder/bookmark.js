var siteNameInput = document.getElementById("siteName");
var siteUrlInput = document.getElementById("siteUrl");
var submitBtn = document.getElementById("submit");
var array = [];

if (localStorage.getItem("sites") == null) {
  array = [];
} else {
  array = JSON.parse(localStorage.getItem("sites"));
  displaySites();
}

submitBtn.addEventListener("click", () => {
  var site = {
    name: siteNameInput.value,
    url: siteUrlInput.value,
  };
  array.push(site);
  localStorage.setItem("sites", JSON.stringify(array));
  clearInputs();
  displaySites();
});

function clearInputs() {
  siteNameInput.value = "";
  siteUrlInput.value = "";
}

function displaySites() {
  var box = "";
  for (let i = 0; i < array.length; i++) {
    box += `
<tr>
            <td>${i}</td>
            <td>${array[i].name}</td>
            <td><a href="${array[i].url}" target="_blank"><button class="btn btn-outline-info">visit</button></a></td>
            <td><button class="btn btn-outline-danger btn-delete" data-index="${i}">Delete</button></td>
          </tr>
`;
  }
  document.getElementById("tableData").innerHTML = box;

  var allBtnDeleletes = document.querySelectorAll(".btn-delete");
  allBtnDeleletes.forEach((btn) => {
    btn.addEventListener("click", () => {
      var x = btn.getAttribute("data-index");
      deleteSite(x);
    });
  });
}

function deleteSite(index) {
  array.splice(index, 1);
  localStorage.setItem("sites", JSON.stringify(array));
  displaySites();
}

document.querySelectorAll("input").forEach((input) => {
  input.addEventListener("input", () => {
    validation(input);
  });
});

function validation(element) {
  var regex = {
    siteName: /^[A-Z][a-z]{2,8}$/,
    siteUrl:
      /^(https?:\/\/)?(www\.)?[a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)$/,
  };

  if (regex[element.id].test(element.value) == true) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.replace("d-block", "d-none");
  } else {
    element.classList.remove("is-valid");
    element.classList.add("is-invalid");
    element.nextElementSibling.classList.replace("d-none", "d-block");
  }
}
