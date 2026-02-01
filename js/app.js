const elAddButton = document.getElementById("add");
const elEditModal = document.getElementById("editModal");
const elForm = document.getElementById("form");

let editedElementId = null;

let state = null;

function ui(data) {
  const elContainer = document.getElementById("container");
  elContainer.innerHTML = null;
  data.forEach((element) => {
const clone = document
  .getElementById("cardTemp")
  .cloneNode(true).content;

clone.querySelector(".js-name").innerText =
  element.name || "No name"; 

clone.querySelector(".js-category").innerText = element.category || "No data";
clone.querySelector(".js-speed").innerText = element.speed || "No data";
clone.querySelector(".js-sound").innerText = element.soundText || "No data";
clone.querySelector(".js-year").innerText = element.year || "No data";
clone.querySelector(".js-weight").innerText = element.weight || "No data";
clone.querySelector(".js-color").innerText = element.color || "No data";
clone.querySelector(".js-habitat").innerText = element.habitat || "No data";
clone.querySelector(".js-isWild").innerText =
  element.isWild ? "Yes" : "No" || "No data";

clone.querySelector(".js-edit").id = element.id;
clone.querySelector(".js-delete").id = element.id;

elContainer.appendChild(clone);

  });
}

function stateChanger(value) {
  state = value;
  ui(state);
}

function isLogged() {
  if (localStorage.getItem("token")) {
    return true;
  } else {
    return false;
  }
}

// Get all
fetch("https://json-api.uz/api/project/game-over/animals")
  .then((res) => {
    return res.json();
  })
  .then((res) => {
    stateChanger(res.data);
  });

// Delete
function deleteAnimal(id) {
  fetch("https://json-api.uz/api/project/game-over/animals/" + id, {
    method: "DELETE",
    headers: {
      Authorization: "Bearer " + localStorage.getItem("token"),
    },
  })
    .then((res) => {
      return res.text();
    })
    .then((res) => {
      const result = state.filter((el) => el.id != id);
      stateChanger(result);
      alert(res);
    });
}

function edit(data) {
  fetch("https://json-api.uz/api/project/game-over/animals/" + data.id, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + localStorage.getItem("token"),
    },
    body: JSON.stringify(data),
  })
    .then((res) => {
      return res.json();
    })
    .then((res) => {
      const result = state.map((el) => {
        if (el.id == data.id) {
          return res;
        } else {
          return el;
        }
      });

      elEditModal.close();
      stateChanger(result);
    });
}

const elContainer = document.getElementById("container");

elContainer.addEventListener("click", (evt) => {
  if (evt.target.classList.contains("js-delete")) {
    if (isLogged()) {
      deleteAnimal(evt.target.id);
    } else {
      location.href = "./pages/login.html";
    }
  }

  if (evt.target.classList.contains("js-edit")) {
    if (isLogged()) {
      const foudElement = state.find((el) => el.id == evt.target.id);

      elForm.name.value = foudElement.name;
      elForm.category.value = foudElement.category;
      elForm.speed.value = foudElement.speed;
      elForm.soundText.value = foudElement.soundText;
      elForm.year.value = foudElement.year;
      elForm.weight.value = foudElement.weight;
      elForm.color.value = foudElement.color;
      elForm.habitat.value = foudElement.habitat;
      elForm.isWild.value = foudElement.isWild;

      editedElementId = evt.target.id;

      elEditModal.showModal();
    } else {
      location.href = "./pages/login.html";
    }
  }
});

elAddButton?.addEventListener("click", (evt) => {
  if (isLogged() == false) {
    evt.preventDefault();
    location.href = "./pages/login.html";
  }
});

elForm.addEventListener("submit", (evt) => {
  evt.preventDefault();
  const formData = new FormData(elForm);
  const result = {};

  formData.forEach((value, key) => {
    result[key] = value;
  });

  result.id = editedElementId;

  edit(result);
});
