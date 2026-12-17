

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


const menuToggle = document.getElementById("menu-toggle");


document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    menuToggle.checked = false;
  });
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    menuToggle.checked = false;
  }
});


const themeButton = document.getElementById("theme-toggle");
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeButton.textContent = theme === "dark" ? "Light" : "Dark";
  themeButton.setAttribute("aria-label", "Switch to " + (theme === "dark" ? "light" : "dark") + " mode");
}


let savedTheme = null;
try {
  savedTheme = localStorage.getItem("theme");
} catch (error) {

}
const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (systemPrefersDark ? "dark" : "light"));


themeButton.hidden = false;

themeButton.addEventListener("click", function () {
  const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem("theme", nextTheme);
  } catch (error) {

  }
});

const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        document.querySelectorAll(".nav-links a").forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  },
  
  { rootMargin: "-45% 0px -50% 0px" }
);

sections.forEach(function (section) {
  observer.observe(section);
});

const form = document.getElementById("contact-form");
const statusMessage = document.getElementById("form-status");

function showStatus(message, type) {
  statusMessage.textContent = message;
  statusMessage.className = "form-status " + type;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const action = form.getAttribute("action");

 
  if (!action || action === "#") {
    showStatus("This form isn't connected yet. Add your form service URL to the form's action.", "error");
    return;
  }

  const submitButton = form.querySelector("button[type='submit']");
  submitButton.disabled = true;
  showStatus("Sending...", "");

  fetch(action, {
    method: "POST",
    body: new FormData(form),
    headers: { Accept: "application/json" }
  })
    .then(function (response) {
      
      return response.json().then(function (data) {
        if (data.ok) {
          form.reset();
          showStatus(data.message, "success");
        } else {
          showStatus(data.message, "error");
        }
      });
    })
    .catch(function () {
      showStatus("Something went wrong. Please try again or email me directly.", "error");
    })
    .then(function () {
      submitButton.disabled = false;
    });
});