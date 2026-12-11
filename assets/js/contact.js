document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  contactForm.addEventListener("submit", (e) => {
    const honeyField = contactForm.querySelector('input[name="_honey"]');
    if (honeyField && honeyField.value.trim() !== "") {
      e.preventDefault();
    }
  });
});
