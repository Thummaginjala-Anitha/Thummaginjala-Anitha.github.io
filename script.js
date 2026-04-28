function scrollToContact() {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
}

function submitForm() {
    let name = document.getElementById("name").value;
    alert("Thank you " + name + "! Your message has been sent.");
    return false;
}