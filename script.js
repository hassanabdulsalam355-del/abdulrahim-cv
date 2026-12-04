// Grab the form element from the DOM
const form = document.getElementById("myForm");

// Listen for the submit event
form.addEventListener("submit", function (event) {
  // Prevent the default browser reload behavior
  event.preventDefault();

  // Retrieve input elements and error containers
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");

  // Flag tracking validation state
  let isValid = true;

  // Validate Name field (Checks if empty)
  if (nameInput.value.trim() === "") {
    nameError.style.display = "block";
    isValid = false;
  } else {
    nameError.style.display = "none";
  }

  // Validate Email field (Checks if empty or incorrectly formatted)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailInput.value.trim() === "" || !emailPattern.test(emailInput.value)) {
    emailError.style.display = "block";
    isValid = false;
  } else {
    emailError.style.display = "none";
  }

  // If both fields pass validation, process the form
  if (isValid) {
    alert("Success! Form submitted successfully.");

    // Log the actual values to the console
    console.log("Submitted Name:", nameInput.value);
    console.log("Submitted Email:", emailInput.value);

    // Optional: Reset form fields after successful submission
    form.reset();
  }
});
