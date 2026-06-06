function showError(inputEl, msgEl, message) {
  inputEl.classList.add("border-error");
  inputEl.classList.remove("border-outline-variant");
  msgEl.textContent = message;
  msgEl.classList.remove("hidden");
}

function clearError(inputEl, msgEl) {
  inputEl.classList.remove("border-error");
  inputEl.classList.add("border-outline-variant");
  msgEl.classList.add("hidden");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const submitBtn = document.getElementById("signin-btn");
const formSignin = document.getElementById("form-sign-in");
const globalError = document.getElementById("global-error");

// ==================== REAL-TIME VALIDATE ====================

function validateEmail() {
  const val = emailInput.value.trim();
  if (!val) {
    showError(emailInput, emailError, "Email không được để trống.");
    return false;
  }
  if (!isValidEmail(val)) {
    showError(
      emailInput,
      emailError,
      "Email không đúng định dạng (vd: name@email.com).",
    );
    return false;
  }
  clearError(emailInput, emailError);
  return true;
}

function validatePassword() {
  const val = passwordInput.value;
  if (!val) {
    showError(passwordInput, passwordError, "Mật khẩu không được để trống.");
    return false;
  }
  clearError(passwordInput, passwordError);
  return true;
}

emailInput.addEventListener("input", validateEmail);
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("input", validatePassword);
passwordInput.addEventListener("blur", validatePassword);

// ==================== SIGN IN LOGIC ====================

async function signIn() {
  const emailOk = validateEmail();
  const passwordOk = validatePassword();

  if (!emailOk || !passwordOk) return;

  // Show loading state
  submitBtn.disabled = true;
  submitBtn.textContent = "Đang đăng nhập...";
  globalError.classList.add("hidden");

  try {
    const res = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: emailInput.value.trim(),
        password: passwordInput.value,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      globalError.textContent =
        "Email hoặc mật khẩu không chính xác. Vui lòng thử lại.";
      globalError.classList.remove("hidden");
      // Đánh dấu đỏ cả 2 field
      showError(emailInput, emailError, "");
      emailError.classList.add("hidden");
      showError(passwordInput, passwordError, "");
      passwordError.classList.add("hidden");
      return;
    }

    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("user", JSON.stringify(data.user));

    // Chuyển hướng
    window.location.href = "./html/home.html";
  } catch (error) {
    console.error(error);
    globalError.textContent =
      "Không thể kết nối đến máy chủ. Vui lòng thử lại.";
    globalError.classList.remove("hidden");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Sign In";
  }
}

formSignin.addEventListener("submit", function (e) {
  e.preventDefault();
  signIn();
});
