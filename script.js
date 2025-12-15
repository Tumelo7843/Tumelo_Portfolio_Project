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

// Form Validation + AJAX submit to FormSubmit
const form = document.querySelector("[data-form]");
if (form) {
  const inputs = form.querySelectorAll("[data-form-input]");
  const submitBtn = form.querySelector("[data-form-btn]");
  const feedback = form.querySelector(".form-feedback");

  const validateForm = () => {
    const isValid = [...inputs].every(input => input.value.trim() !== "");
    submitBtn.disabled = !isValid;
    return isValid;
  };

  inputs.forEach(input => {
    input.addEventListener("input", validateForm);
    input.addEventListener("change", validateForm);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    submitBtn.disabled = true;
    feedback.textContent = "Sending...";
    feedback.style.color = "#444";

    const url = form.getAttribute("action");
    const formData = new FormData(form);

    fetch(url, {
      method: "POST",
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(response => {
      if (!response.ok) throw new Error("Network response was not ok");
      return response.json();
    })
    .then(data => {
      feedback.textContent = "✓ Message sent successfully!";
      feedback.style.color = "var(--accent)";
      form.reset();
      submitBtn.disabled = true;
      setTimeout(() => {
        feedback.textContent = "";
      }, 4000);
    })
    .catch(err => {
      feedback.textContent = "✕ Failed to send. Try again later.";
      feedback.style.color = "#c0392b";
      submitBtn.disabled = false;
      console.error("Form submit error:", err);
    });
  });
}