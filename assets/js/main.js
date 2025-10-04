// Menu toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Calculator

const btnCalc = document.getElementById("btn-calc");
const calcOut = document.getElementById("calc-out");

btnCalc.addEventListener("click", () => {
  const tip = document.getElementById("tip").value;
  const sup = parseFloat(document.getElementById("sup").value || "0");
  const instr = document.getElementById("instr").checked;

  let baseLei = 0;
  if (tip === "bloc") baseLei = 3990;
  else if (tip === "casa") baseLei = 2990;
  else if (tip === "hala") baseLei = 5490;
  else if (tip === "birouri") baseLei = 4490;

  const fSup = Math.ceil(sup / 100) * 0.15;
  let total = Math.round(baseLei * (1 + fSup));
  if (instr) total += 1500;

  calcOut.innerHTML = `
    <div>
      <h3>Rezultat estimativ</h3>
      <p><strong>${new Intl.NumberFormat("ro-RO").format(total)} lei/an</strong></p>
      <p style="color:#555">+ TVA • Include 1 vizită & raport scurt</p>
    </div>
  `;
  calcOut.classList.add("highlight");
  setTimeout(() => calcOut.classList.remove("highlight"), 1500);
});

form.addEventListener("input", calcLei);
calcLei();

// Contact form mailto
// === FORMULARIO DE CONTACTO MEJORADO ===
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(contactForm);
  const nume = data.get("nume");
  const email = data.get("email");
  const tel = data.get("telefon") || "";
  const subiect = data.get("subiect") || "Solicitare ofertă UCE";
  const mesaj = data.get("mesaj");

  // Indicador de envío
  formStatus.textContent = "Se deschide clientul de email...";
  formStatus.className = "form-status";

  // Construye el correo
  const body = `Nume: ${nume}%0AEmail: ${email}%0ATelefon: ${tel}%0A%0AMesaj:%0A${encodeURIComponent(mesaj)}`;
  window.location.href = `mailto:contact@urmarire-constructii.ro?subject=${encodeURIComponent(subiect)}&body=${body}`;

  // Feedback visual
  setTimeout(() => {
    formStatus.textContent = "Clientul de e-mail s-a deschis. Verificați mesajul înainte de trimitere.";
    formStatus.classList.add("success");
  }, 1000);
});

