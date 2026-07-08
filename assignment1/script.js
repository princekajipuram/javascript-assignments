const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const courseInput = document.getElementById("course");
const button = document.getElementById("showBtn");
const card = document.getElementById("card");

button.addEventListener("click", function () {

    const name = nameInput.value;
    const age = ageInput.value;
    const course = courseInput.value;

    if (name === "" || age === "" || course === "") {
        alert("Please fill all fields");
        return;
    }

    card.innerHTML = `
        <h3>Student Details</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Course:</strong> ${course}</p>
    `;

    nameInput.value = "";
    ageInput.value = "";
    courseInput.value = "";

});