/* ======================= FILE: script.js ======================= */

function openTreatment(card) {
    const img = card.querySelector("img").src;
    const title = card.querySelector("h3").innerText;
    const desc = card.querySelector("p").innerText;

    document.getElementById("modalImg").src = img;
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalDesc").innerText = desc;
    document.getElementById("treatmentModal").style.display = "flex";
}

function closeTreatment() {
    document.getElementById("treatmentModal").style.display = "none";
}
// Contact Form Validation
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (name === "" || email === "" || phone === "") {
    alert("Please fill all required fields");
    return false;
  }

  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address");
    return false;
  }

  alert("Form submitted successfully!");
  return true;
}
