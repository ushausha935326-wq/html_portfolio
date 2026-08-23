// ========================================
// DARK / LIGHT MODE
// ========================================

const themeToggle =
    document.getElementById("themeToggle");


function updateThemeButton() {

    if (
        document.body.classList.contains("dark-mode")
    ) {

        themeToggle.textContent = "☀️ Light Mode";

    } else {

        themeToggle.textContent = "🌙 Dark Mode";

    }

}


function toggleDarkMode() {

    document.body.classList.toggle("dark-mode");

    const isDarkMode =
        document.body.classList.contains("dark-mode");

    localStorage.setItem(
        "darkMode",
        isDarkMode
    );

    updateThemeButton();

}


themeToggle.addEventListener(
    "click",
    toggleDarkMode
);


// Load saved theme

const savedDarkMode =
    localStorage.getItem("darkMode");


if (savedDarkMode === "true") {

    document.body.classList.add("dark-mode");

}

updateThemeButton();


// ========================================
// PROFILE IMAGE INTERACTION
// ========================================

const profileImage =
    document.getElementById("profileImage");


function enlargeProfileImage() {

    profileImage.classList.toggle(
        "image-enlarged"
    );

}


profileImage.addEventListener(
    "click",
    enlargeProfileImage
);


// ========================================
// CONTACT FORM
// ========================================

const contactForm =
    document.getElementById("contactForm");

const nameInput =
    document.getElementById("name");

const emailInput =
    document.getElementById("email");

const messageInput =
    document.getElementById("message");

const nameError =
    document.getElementById("nameError");

const emailError =
    document.getElementById("emailError");

const messageError =
    document.getElementById("messageError");

const formSuccess =
    document.getElementById("formSuccess");


// ========================================
// REUSABLE FUNCTIONS
// ========================================

function showError(element, message) {

    element.textContent = message;

}


function clearErrors() {

    nameError.textContent = "";

    emailError.textContent = "";

    messageError.textContent = "";

    formSuccess.textContent = "";

}


function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
    );

}


// ========================================
// FORM VALIDATION
// ========================================

function validateForm() {

    clearErrors();

    let isValid = true;

    const name =
        nameInput.value.trim();

    const email =
        emailInput.value.trim();

    const message =
        messageInput.value.trim();


    if (name === "") {

        showError(
            nameError,
            "Please enter your name."
        );

        isValid = false;

    } else if (name.length < 2) {

        showError(
            nameError,
            "Name must contain at least 2 characters."
        );

        isValid = false;

    }


    if (email === "") {

        showError(
            emailError,
            "Please enter your email address."
        );

        isValid = false;

    } else if (!isValidEmail(email)) {

        showError(
            emailError,
            "Please enter a valid email address."
        );

        isValid = false;

    }


    if (message === "") {

        showError(
            messageError,
            "Please enter your message."
        );

        isValid = false;

    } else if (message.length < 10) {

        showError(
            messageError,
            "Message must contain at least 10 characters."
        );

        isValid = false;

    }


    return isValid;

}


// ========================================
// FORM SUBMIT
// ========================================

contactForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        const isValid =
            validateForm();

        if (isValid) {

            formSuccess.textContent =
                "Message submitted successfully! Thank you for contacting me.";

            contactForm.reset();

        }

    }
);


// ========================================
// REAL-TIME VALIDATION
// ========================================

nameInput.addEventListener(
    "input",
    function () {

        if (
            nameInput.value.trim().length >= 2
        ) {

            nameError.textContent = "";

        }

    }
);


emailInput.addEventListener(
    "input",
    function () {

        if (
            isValidEmail(
                emailInput.value.trim()
            )
        ) {

            emailError.textContent = "";

        }

    }
);


messageInput.addEventListener(
    "input",
    function () {

        if (
            messageInput.value.trim().length >= 10
        ) {

            messageError.textContent = "";

        }

    }
);


// ========================================
// SCROLL TO TOP
// ========================================

const scrollTopBtn =
    document.getElementById("scrollTopBtn");


function showScrollButton() {

    if (window.scrollY > 300) {

        scrollTopBtn.classList.add("show");

    } else {

        scrollTopBtn.classList.remove("show");

    }

}


window.addEventListener(
    "scroll",
    showScrollButton
);


scrollTopBtn.addEventListener(
    "click",
    function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);