const button = document.getElementById("submit-button");

button.addEventListener("click", function () {

    const nameInput = document.getElementById("name");
    const phoneInput = document.getElementById("phone");
    const dateInput = document.getElementById("date");

    const nameError = document.getElementById("name-error");
    const phoneError = document.getElementById("phone-error");
    const dateError = document.getElementById("date-error");


    if (nameInput.value.length < 3) {

        nameError.style.display = "block";
        nameInput.classList.add("error");

    } else {

        nameError.style.display = "none";
        nameInput.classList.remove("error");

    }


    if (phoneInput.value.length !== 9) {

        phoneError.style.display = "block";
        phoneInput.classList.add("error");

    } else {

        phoneError.style.display = "none";
        phoneInput.classList.remove("error");

    }


    const hour = parseInt(dateInput.value);

    if (isNaN(hour) || hour < 9 || hour > 19) {

        dateError.style.display = "block";
        dateInput.classList.add("error");

    } else {

        dateError.style.display = "none";
        dateInput.classList.remove("error");

    }

});
