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

form.addEventListener("input", function() {
    const fields = form.querySelectorAll("input[required]");

    const allFilled = Array.from(fields).every(function(field) {
        return field.value.trim() !== "";
    });

    submitBtn.disabled = !allFilled;
});