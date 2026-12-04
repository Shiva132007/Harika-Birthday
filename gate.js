const nameEntryForm = document.getElementById("nameEntryForm");
const guestName = document.getElementById("guestName");
const nameEntryError = document.getElementById("nameEntryError");
const loginCard = document.getElementById("loginCard");
const singleConfirm = document.getElementById("singleConfirm");
const notSingleConfirm = document.getElementById("notSingleConfirm");
const cryingPopup = document.getElementById("cryingPopup");
let birthdayName = "";

nameEntryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredName = guestName.value.trim();
  const normalizedName = enteredName.toLowerCase();
  const name = normalizedName === "harika"
    ? "Harika"
    : normalizedName === "m.harika"
      ? "m.harika"
      : "";
  if (!name) {
    nameEntryError.textContent = "Please enter Harika or m.harika to continue.";
    guestName.setAttribute("aria-invalid", "true");
    guestName.focus();
    return;
  }

  nameEntryError.textContent = "";
  guestName.removeAttribute("aria-invalid");
  birthdayName = name;
  nameEntryForm.hidden = true;
  loginCard.hidden = false;
});

guestName.addEventListener("input", () => {
  nameEntryError.textContent = "";
  guestName.removeAttribute("aria-invalid");
});

function openBirthdayHome() {
  window.location.assign(`home.html?name=${encodeURIComponent(birthdayName)}`);
}

function showCryingPopup() {
  singleConfirm.hidden = true;
  notSingleConfirm.hidden = true;
  cryingPopup.hidden = false;
  setTimeout(openBirthdayHome, 1600);
}

function showSadQuestion() {
  loginCard.hidden = true;
  singleConfirm.hidden = true;
  notSingleConfirm.hidden = false;
}

document.querySelector('[data-answer="yes"]').addEventListener("click", () => {
  loginCard.hidden = true;
  singleConfirm.hidden = false;
});

document.querySelector('[data-answer="no"]').addEventListener("click", showSadQuestion);
singleConfirm.querySelector('[data-confirm="yes"]').addEventListener("click", openBirthdayHome);
singleConfirm.querySelector('[data-confirm="no"]').addEventListener("click", showCryingPopup);
notSingleConfirm.querySelector('[data-not-single="yes"]').addEventListener("click", openBirthdayHome);
notSingleConfirm.querySelector('[data-not-single="no"]').addEventListener("click", showCryingPopup);
