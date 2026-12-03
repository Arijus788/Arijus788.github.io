const form = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const data = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        rating1: Number(document.getElementById("rating1").value),
        rating2: Number(document.getElementById("rating2").value),
        rating3: Number(document.getElementById("rating3").value)
    };

    console.log(data);

    document.getElementById("formResults").innerText =
        "First name: " + data.firstName + "\n" +
        "Last name: " + data.lastName + "\n" +
        "Email: " + data.email + "\n" +
        "Phone number: " + data.phone + "\n" +
        "Address: " + data.address + "\n" +
        "Rating 1: " + data.rating1 + "\n" +
        "Rating 2: " + data.rating2 + "\n" +
        "Rating 3: " + data.rating3;

    const average = (data.rating1 + data.rating2 + data.rating3) / 3;

    document.getElementById("averageResult").innerText =
        data.firstName + " " + data.lastName + ": " + average.toFixed(2);
});

const fields = form.querySelectorAll("input[required]");
const phone = document.getElementById("phone");

phone.addEventListener("input", function() {
    let digits = phone.value.replace(/\D/g, "");

    if (digits.startsWith("370")) {
        digits = digits.slice(3);
    }

    digits = digits.slice(0, 8);

    if (digits.length === 0) {
        phone.value = "";
    } else if (digits.length <= 3) {
        phone.value = "+370 " + digits;
    } else {
        phone.value = "+370 " + digits.slice(0, 3) + " " + digits.slice(3);
    }
});

function validateField(field) {
    const value = field.value.trim();
    let error = "";

    if (value === "") {
        error = "This field is required.";
    } else if (field.id === "firstName" || field.id === "lastName") {
        if (!/^\p{L}+$/u.test(value)) {
            error = "Only letters are allowed.";
        }
    } else if (field.id === "email") {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            error = "Enter a valid email address.";
        }
    } else if (field.id === "phone") {
    if (!/^\+370 6\d{2} \d{5}$/.test(value)) {
        error = "Enter a valid Lithuanian phone number.";
    }
} else if (field.id.startsWith("rating")) {
        if (Number(value) < 1 || Number(value) > 10 || !Number.isInteger(Number(value))) {
            error = "Enter a whole number from 1 to 10.";
        }
    }

    return error;
}

form.addEventListener("input", function(event) {
    const field = event.target;

    if (!field.matches("input[required]")) {
        return;
    }

    const error = validateField(field);

    field.classList.toggle("is-invalid", error !== "");

    const allValid = Array.from(fields).every(function(field) {
        return validateField(field) === "";
    });

    submitBtn.disabled = !allValid;
});

const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", function() {
    form.reset();

    document.getElementById("formResults").innerText = "";
    document.getElementById("averageResult").innerText = "";

    fields.forEach(function(field) {
        field.classList.remove("is-invalid");
    });

    submitBtn.disabled = true;
});