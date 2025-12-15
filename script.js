// Navigation & Page Switching
const navButtons = document.querySelectorAll("[data-nav]");
const pages = document.querySelectorAll("[data-page]");

navButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-nav");
    
    // Update nav state
    navButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    
    // Update page visibility
    pages.forEach(page => {
      const isActive = page.getAttribute("data-page") === target;
      page.classList.toggle("active", isActive);
    });
  });
});

// Form Validation
const form = document.querySelector("[data-form]");
if (form) {
  const inputs = form.querySelectorAll("[data-form-input]");
  const submitBtn = form.querySelector("[data-form-btn]");
  const feedback = form.querySelector(".form-feedback");
  
  const validateForm = () => {
    const isValid = [...inputs].every(input => input.value.trim() !== "");
    submitBtn.disabled = !isValid;
  };
  
  inputs.forEach(input => {
    input.addEventListener("input", validateForm);
    input.addEventListener("change", validateForm);
  });
  
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validateForm()) {
      feedback.textContent = "✓ Message sent successfully!";
      feedback.style.color = "var(--accent)";
      form.reset();
      submitBtn.disabled = true;
      setTimeout(() => {
        feedback.textContent = "";
      }, 3000);
    }
  });
}
