// Does not store Enquiry
function validateForm() {
    const name = document.getElementById("name").value.trim();
    const nameErr = document.getElementById("name-error");

    nameErr.textContent = "";

s
    if (name === "" || name.length < 2) {
        nameErr.textContent = "Please enter your name (at least 2 characters).";
        return false;
    }

    alert("Enquiry submitted, thank you!");
    return true;
}