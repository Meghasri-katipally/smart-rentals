document.addEventListener("DOMContentLoaded", () => {
    const actionText = document.getElementById("actionText");
    const toggleText = document.getElementById("toggleText");
    const signUpBtn = document.getElementById("signUpBtn");
    const loginBtn = document.getElementById("loginBtn");
    const nameInput = document.getElementById("nameInput");
    const nameField = document.getElementById("name");
    const emailField = document.getElementById("email");
    const passwordField = document.getElementById("password");
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
  
    let action = "Sign Up";
  
    const validateForm = () => {
      let valid = true;
      nameError.textContent = emailError.textContent = passwordError.textContent = "";
  
      if (action === "Sign Up" && !nameField.value.trim()) {
        nameError.textContent = "Name is required";
        valid = false;
      }
      if (!emailField.value.trim()) {
        emailError.textContent = "Email is required";
        valid = false;
      }
      if (!passwordField.value.trim()) {
        passwordError.textContent = "Password is required";
        valid = false;
      }
      if (valid) {
        console.log({
          name: nameField.value,
          email: emailField.value,
          password: passwordField.value,
        });
      }
    };
  
    const updateAction = (newAction) => {
      action = newAction;
      actionText.textContent = action;
      nameInput.style.display = action === "Login" ? "none" : "flex";
      toggleText.innerHTML =
        action === "Login"
          ? `Forgot Password? <span>Click Here!</span>`
          : `Already have an account? <span>Log in here</span>`;
      signUpBtn.classList.toggle("gray", action === "Login");
      loginBtn.classList.toggle("gray", action === "Sign Up");
    };
  
    toggleText.addEventListener("click", () => {
      updateAction(action === "Sign Up" ? "Login" : "Sign Up");
    });
  
    signUpBtn.addEventListener("click", () => {
      if (action === "Sign Up") validateForm();
    });
  
    loginBtn.addEventListener("click", () => {
      if (action === "Login") validateForm();
    });
  });
  