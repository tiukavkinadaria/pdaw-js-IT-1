const button = document.getElementById("submit-button");
const checkbox = document.querySelector(".checkbox");

button.disabled = true;

checkbox.addEventListener("change", function () {

    if (checkbox.checked) {

        button.disabled = false;
        button.style.backgroundColor = "#d65db1";

    } else {

        button.disabled = true;
        button.style.backgroundColor = "#696969";

    }

});


button.addEventListener("click", function () {

    const nameInput = document.getElementById("name");
    const phoneInput = document.getElementById("phone");
    const dateInput = document.getElementById("date");

    const nameError = document.getElementById("name-error");
    const phoneError = document.getElementById("phone-error");
    const dateError = document.getElementById("date-error");

    let formIsValid = true;

    if (nameInput.value.length < 3) {

        nameError.style.display = "block";
        nameInput.classList.add("error");
        formIsValid = false;

    } else {

        nameError.style.display = "none";
        nameInput.classList.remove("error");

    }

    // Проверка телефона
    if (phoneInput.value.length !== 9) {

        phoneError.style.display = "block";
        phoneInput.classList.add("error");
        formIsValid = false;

    } else {

        phoneError.style.display = "none";
        phoneInput.classList.remove("error");

    }

    const hour = parseInt(dateInput.value);

    if (isNaN(hour) || hour < 9 || hour > 19) {

        dateError.style.display = "block";
        dateInput.classList.add("error");
        formIsValid = false;

    } else {

        dateError.style.display = "none";
        dateInput.classList.remove("error");

    }

    if (formIsValid) {

        document.querySelector(".form").style.display = "none";

        const successMessage =
            document.getElementById("success-message");

        successMessage.style.display = "block";

        successMessage.innerHTML =
            "<h2>✨ Appointment Booked!</h2>" +
            "<p>" +
            nameInput.value +
            ", we will call you to confirm your appointment time.</p>";

    }

});
