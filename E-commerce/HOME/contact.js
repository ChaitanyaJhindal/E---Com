// Contact page functionality
document.addEventListener("DOMContentLoaded", () => {
  initializeForm();
});

// Initialize form validation
function initializeForm() {
  const form = document.getElementById("inquiryForm");
  if (!form) return;
  const inputs = form.querySelectorAll("input, select, textarea");

  // Add real-time validation
  inputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => clearError(input));
  });
}

// Scroll to contact section
function scrollToContact() {
  const contactSection = document.getElementById("contact-info");
  if (contactSection) {
    contactSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// Call phone number
function callNow() {
  window.location.href = "tel:9350511096";
}

function callPhone(phoneNumber) {
  window.location.href = `tel:${phoneNumber}`;
}

// Send email
function sendEmail(emailAddress) {
  window.location.href = `mailto:${emailAddress}?subject=Inquiry from Website`;
}

// Open maps
function openMaps() {
  const address = "1234 Marketing St, Business City, Country";
  const encodedAddress = encodeURIComponent(address);
  window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, "_blank");
}

// Form validation functions
function validateField(field) {
  const fieldName = field.name;
  const value = field.value.trim();
  let isValid = true;
  let errorMessage = "";

  switch (fieldName) {
    case "name":
      if (!value) {
        errorMessage = "Name is required";
        isValid = false;
      } else if (value.length < 2) {
        errorMessage = "Name must be at least 2 characters";
        isValid = false;
      }
      break;

    case "email":
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) {
        errorMessage = "Email is required";
        isValid = false;
      } else if (!emailRegex.test(value)) {
        errorMessage = "Please enter a valid email address";
        isValid = false;
      }
      break;

    case "subject":
      if (!value) {
        errorMessage = "Please select a subject";
        isValid = false;
      }
      break;

    case "message":
      if (!value) {
        errorMessage = "Message is required";
        isValid = false;
      } else if (value.length < 10) {
        errorMessage = "Message must be at least 10 characters";
        isValid = false;
      }
      break;
  }

  showFieldError(fieldName, errorMessage, !isValid);
  return isValid;
}

function showFieldError(fieldName, message, show) {
  const errorElement = document.getElementById(`${fieldName}Error`);
  const field = document.getElementById(fieldName);

  if (show) {
    errorElement.textContent = message;
    errorElement.style.display = "block";
    field.style.borderColor = "#ef4444";
  } else {
    errorElement.style.display = "none";
    field.style.borderColor = "#e5e7eb";
  }
}

function clearError(field) {
  const fieldName = field.name;
  const errorElement = document.getElementById(`${fieldName}Error`);
  if (errorElement) {
    errorElement.style.display = "none";
    field.style.borderColor = "#e5e7eb";
  }
}

// Handle form submission
function handleFormSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const formData = new FormData(form);
  const submitBtn = document.getElementById("submitBtn");
  const btnText = submitBtn.querySelector(".btn-text");
  const btnLoading = submitBtn.querySelector(".btn-loading");

  // Validate all fields
  let isFormValid = true;
  const fields = ["name", "email", "subject", "message"];

  fields.forEach((fieldName) => {
    const field = document.getElementById(fieldName);
    if (!validateField(field)) {
      isFormValid = false;
    }
  });

  if (!isFormValid) {
    showNotification("Please fix the errors above", "error");
    return;
  }

  // Show loading state
  submitBtn.disabled = true;
  btnText.style.display = "none";
  btnLoading.style.display = "inline";

  // Simulate form submission
  setTimeout(() => {
    // Reset button state
    submitBtn.disabled = false;
    btnText.style.display = "inline";
    btnLoading.style.display = "none";

    // Show success modal
    showSuccessModal(formData);

    // Reset form
    form.reset();
    clearAllErrors();
  }, 2000);
}

function clearAllErrors() {
  const errorElements = document.querySelectorAll(".error-message");
  const inputElements = document.querySelectorAll("input, select, textarea");

  errorElements.forEach((error) => {
    error.style.display = "none";
  });

  inputElements.forEach((input) => {
    input.style.borderColor = "#e5e7eb";
  });
}

// Show success modal
function showSuccessModal(formData) {
  const modal = document.getElementById("successModal");
  const referenceId = generateReferenceId();

  document.getElementById("referenceId").textContent = referenceId;

  modal.style.display = "block";
  document.body.style.overflow = "hidden";

  // Log form data (in real app, this would be sent to server)
  console.log("Form submitted:", {
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    referenceId: referenceId,
    timestamp: new Date().toISOString(),
  });
}

// Close success modal
function closeSuccessModal() {
  const modal = document.getElementById("successModal");
  modal.style.display = "none";
  document.body.style.overflow = "auto";
}

// Generate reference ID
function generateReferenceId() {
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 8);
  return `REF-${timestamp}-${randomStr}`.toUpperCase();
}

// Show notification
function showNotification(message, type = "success") {
  const notification = document.createElement("div");
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === "error" ? "#ef4444" : "#10b981"};
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    z-index: 1000;
    animation: slideInRight 0.3s ease;
    max-width: 300px;
  `;
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 4000);
}

// Add CSS animation
const style = document.createElement("style");
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;
document.head.appendChild(style);

// Close modal when clicking outside
window.onclick = (event) => {
  const modal = document.getElementById("successModal");
  if (event.target === modal) {
    closeSuccessModal();
  }
};

// Handle escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSuccessModal();
  }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add loading animation to contact action buttons
document.querySelectorAll(".contact-action-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    const originalText = this.textContent;
    this.textContent = "Loading...";
    this.disabled = true;

    setTimeout(() => {
      this.textContent = originalText;
      this.disabled = false;
    }, 1000);
  });
});