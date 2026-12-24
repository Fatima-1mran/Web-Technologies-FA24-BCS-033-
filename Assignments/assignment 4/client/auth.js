const loginForm = document.querySelector("#login-form");
const registerForm = document.querySelector("#register-form");
const form = loginForm || registerForm;

const nameRegex = /^[A-Za-z][A-Za-z .'-]{1,49}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const passwordRegex = /^.{6,}$/;

const nextPage =
  new URLSearchParams(window.location.search).get("next") === "checkout"
    ? "/checkout"
    : "/";

function check(inputId, regex, message) {
  const input = document.querySelector("#" + inputId);
  const valid = regex.test(input.value.trim());
  document.querySelector("#" + inputId + "-error").textContent = valid ? "" : message;
  input.classList.toggle("input-bad", !valid);
  return valid;
}

async function sendForm(path, body) {
  const formError = document.querySelector("#form-error");
  formError.textContent = "";

  try {
    const response = await fetch(API_URL + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const result = await response.json();
    if (!response.ok) {
      formError.textContent = result.error;
      return;
    }
    saveLogin(result.data);
    window.location.href = nextPage;
  } catch (error) {
    console.error("Request failed:", error);
    formError.textContent = "Could not reach the server. Is it running?";
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const results = [
    check("email", emailRegex, "Enter a valid email, for example name@example.com."),
    check("password", passwordRegex, "Password must be at least 6 characters."),
  ];
  if (registerForm) {
    results.push(check("name", nameRegex, "Enter your full name (letters only, at least 2 characters)."));
  }
  if (results.includes(false)) {
    return;
  }

  const body = {
    email: document.querySelector("#email").value.trim(),
    password: document.querySelector("#password").value,
  };
  if (registerForm) {
    body.name = document.querySelector("#name").value.trim();
    sendForm("/auth/register", body);
  } else {
    sendForm("/auth/login", body);
  }
});

if (loginForm && getToken() && getUser()) {
  loginForm.style.display = "none";
  document.querySelector("#logged-in").style.display = "block";
  document.querySelector("#user-name").textContent = getUser().name;
  document.querySelector("#logout-btn").addEventListener("click", function () {
    logout();
    window.location.reload();
  });
}
