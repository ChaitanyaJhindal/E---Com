 let loginIdentifier = ""; // to store email or phone across steps



// Modal and form variables
let currentStep = "email";


document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  form.addEventListener("submit", handleFormSubmit);



const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", handleSignup);
  
  // Add real-time password validation
  const passwordInput = document.getElementById("signupPassword");
  if (passwordInput) {
    passwordInput.addEventListener("input", function() {
      const password = this.value;
      const existingWarning = document.querySelector(".password-warning");
      
      if (existingWarning) {
        existingWarning.remove();
      }
      
      if (password.length > 0) {
        const warningDiv = document.createElement("div");
        warningDiv.className = "password-warning";
        
        if (password.length < 6) {
          warningDiv.style.cssText = `
            color: #f59e0b;
            font-size: 0.75rem;
            margin-top: 0.25rem;
            font-weight: 500;
          `;
          warningDiv.textContent = `Password needs ${6 - password.length} more characters`;
        } else {
          warningDiv.style.cssText = `
            color: #10b981;
            font-size: 0.75rem;
            margin-top: 0.25rem;
            font-weight: 500;
          `;
          warningDiv.textContent = "✓ Password length is good";
        }
        
        this.parentNode.appendChild(warningDiv);
      }
    });
  }
}
else {
  console.log("❌ Signup form not found in DOM!");
}

})



// Show error below form
function showError(message) {
  const existingError = document.querySelector(".error-message");
  if (existingError) existingError.remove();

  const errorDiv = document.createElement("div");
  errorDiv.className = "error-message";
  errorDiv.style.cssText = `
    color: #ef4444;
    font-size: 0.875rem;
    margin-top: 0.5rem;
    padding: 0.5rem;
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 4px;
    animation: errorSlideIn 0.3s ease-out;
    box-shadow: 0 4px 12px rgba(239, 68, 68, 0.15);
  `;
  errorDiv.textContent = message;

  const form = document.getElementById("loginForm");
  form.appendChild(errorDiv);

  // Auto-scroll to show the error message
  errorDiv.scrollIntoView({ 
    behavior: 'smooth', 
    block: 'center' 
  });

  setTimeout(() => {
    if (errorDiv.parentNode) errorDiv.remove();
  }, 5000);
}

// Show error for signup modal
function showSignupError(message) {
  const existingError = document.querySelector(".signup-error-message");
  if (existingError) existingError.remove();

  const errorDiv = document.createElement("div");
  errorDiv.className = "signup-error-message";
  errorDiv.style.cssText = `
    color: #ef4444;
    font-size: 0.875rem;
    margin: 1rem 0;
    padding: 0.75rem;
    background: #fef2f2;
    border: 1px solid #fecaca;
    border-radius: 8px;
    font-weight: 500;
    text-align: center;
    animation: errorSlideIn 0.3s ease-out;
    box-shadow: 0 4px 12px rgba(239, 68, 68, 0.15);
  `;
  errorDiv.textContent = message;

  const signupForm = document.getElementById("signupForm");
  signupForm.insertBefore(errorDiv, signupForm.firstChild);

  // Auto-scroll to show the error message
  errorDiv.scrollIntoView({ 
    behavior: 'smooth', 
    block: 'center' 
  });

  // Also scroll the modal to top to ensure visibility
  const modal = document.getElementById("signupModal");
  if (modal) {
    modal.scrollTop = 0;
  }

  setTimeout(() => {
    if (errorDiv.parentNode) errorDiv.remove();
  }, 8000);
}

function validateEmailOrPhone(input) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[+]?[1-9][\d]{9,14}$/;
  return emailRegex.test(input) || phoneRegex.test(input.replace(/\s/g, ""));
}

function togglePassword() {
  const passwordInput = document.getElementById("password");
  const toggleBtn = document.querySelector(".password-toggle");
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
        <line x1="1" y1="1" x2="23" y2="23"></line>
      </svg>`;
  } else {
    passwordInput.type = "password";
    toggleBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      </svg>`;
  }
}

function handleFormSubmit(event) {
  event.preventDefault();

  const emailOrPhoneInput = document.getElementById("emailOrPhone");
  const password = document.getElementById("password").value;
  const submitBtn = document.getElementById("submitBtn");
  const passwordGroup = document.getElementById("passwordGroup");

  if (currentStep === "email") {
    const emailOrPhone = emailOrPhoneInput.value.trim();
    if (validateEmailOrPhone(emailOrPhone)) {
      loginIdentifier = emailOrPhone; // ✅ Save for next step
      passwordGroup.style.display = "block";
      emailOrPhoneInput.readOnly = true; // ✅ prevent editing
      emailOrPhoneInput.value = emailOrPhone;
      document.getElementById("password").focus();
      submitBtn.textContent = "Sign In";
      currentStep = "password";
    } else {
      showError("Please enter a valid email or mobile number");
    }
  } else {
    if (password.length < 6) {
      showError("Password must be at least 6 characters");
      return;
    }

    submitBtn.textContent = "Signing in...";
    submitBtn.disabled = true;

    fetch('http://localhost:3000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: loginIdentifier, password }) // ✅ use saved value
    })
      .then(res => res.json())
      .then(data => {
        if (data.token) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('username', data.name || "");
          localStorage.setItem('useremail', data.email || "");
          localStorage.setItem('isAdmin', data.isAdmin || false);
          alert("Login successful! Redirecting...");
          window.location.href = "../HOME/index.html";
        } else {
          showError(data.msg || "Login failed");
          submitBtn.textContent = "Sign In";
          submitBtn.disabled = false;
        }
      })
      .catch((error) => {
        showError("Network error. Please try again.");
        submitBtn.textContent = "Sign In";
        submitBtn.disabled = false;
      });
  }
}


// function handleSignup(event) {
//   event.preventDefault();

//   const formData = new FormData(event.target);
//   // const fullName = formData.get("fullName").trim();
//   const name = formData.get("fullName").trim(); // backend expects 'name'

//   const email = formData.get("email").trim();
//   const phone = formData.get("phone").trim();
//   const company = formData.get("company").trim();
//   const password = formData.get("password");
//   const termsAccepted = formData.get("terms");

//   if (!name || !email || !phone || !password) {
//     showError("Please fill in all required fields");
//     return;
//   }

//   if (!termsAccepted) {
//     showError("Please accept the terms and conditions");
//     return;
//   }

//   const submitBtn = event.target.querySelector(".primary-btn");
//   const originalText = submitBtn.textContent;
//   submitBtn.textContent = "Creating account...";
//   submitBtn.disabled = true;

//   fetch('http://localhost:3000/api/signup', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//       name: name,
//       email,
//       phone,
//       company,
//       password
//     })
//   })
//     .then(res => res.json())
//     .then(data => {
      
//       if (data.msg === "Signup successful") {
//         alert("Account created successfully!");
//         event.target.reset();
//         closeSignupModal();
//         submitBtn.textContent = originalText;
//         submitBtn.disabled = false;
//       } else {
//         showError(data.msg || "Signup failed");
//         submitBtn.textContent = originalText;
//         submitBtn.disabled = false;
//       }
//     })
//     .catch((error) => {
//       showError("Network error. Please try again.");
//       submitBtn.textContent = originalText;
//       submitBtn.disabled = false;
//     });
// }


function handleSignup(event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const name = formData.get("fullName").trim();
  const email = formData.get("email").trim();
  const phone = formData.get("phone").trim();
  const company = formData.get("company").trim();
  const password = formData.get("password");
  const termsAccepted = formData.get("terms");

  console.log({ name, email, phone, company, password, termsAccepted });

  if (!name || !email || !phone || !password) {
    showSignupError("Please fill in all required fields");
    return;
  }

  // Validate password length
  if (password.length < 6) {
    showSignupError("Password must be at least 6 characters");
    return;
  }

  if (!termsAccepted) {
    showSignupError("Please accept the terms and conditions");
    return;
  }

  const submitBtn = event.target.querySelector(".primary-btn");
  const originalText = submitBtn.textContent;
  submitBtn.textContent = "Creating account...";
  submitBtn.disabled = true;

  fetch('http://localhost:3000/api/signup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name,
      email,
      phone,
      company,
      password
    })
  })
    .then(res => {
      console.log("Signup API response:", res);
      return res.json();
    })
    .then(data => {
      console.log("Response data:", data);

      if (data.msg === "Signup successful") {
        // Show success message
        const successDiv = document.createElement("div");
        successDiv.style.cssText = `
          color: #10b981;
          font-size: 0.875rem;
          margin: 1rem 0;
          padding: 0.75rem;
          background: #f0fdf4;
          border: 1px solid #bbf7d0;
          border-radius: 8px;
          font-weight: 500;
          text-align: center;
        `;
        successDiv.textContent = "Account created successfully! You can now login.";
        
        const signupForm = document.getElementById("signupForm");
        signupForm.insertBefore(successDiv, signupForm.firstChild);
        
        event.target.reset();
        
        setTimeout(() => {
          closeSignupModal();
          if (successDiv.parentNode) successDiv.remove();
        }, 2000);
      } else {
        showSignupError(data.msg || "Signup failed");
      }

      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    })
    .catch((error) => {
      console.error("Signup error:", error);
      showSignupError("Network error. Please try again.");
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    });
}


function closeSignupModal() {
  document.getElementById("signupModal").style.display = "none";
  document.body.style.overflow = "auto";
}

function showSignupForm() {
  document.getElementById("signupModal").style.display = "block";
  document.body.style.overflow = "hidden";
}

function loginWithGoogle() {
  alert("Google login coming soon!");
}