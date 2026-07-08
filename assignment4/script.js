const loadBtn = document.getElementById("loadBtn");
const userList = document.getElementById("userList");

loadBtn.addEventListener("click", loadUsers);

async function loadUsers() {

    userList.innerHTML = "<li>Loading...</li>";

    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const users = await response.json();

        userList.innerHTML = "";

        users.forEach(function (user) {

            const li = document.createElement("li");

            li.innerHTML = `
                <strong>${user.name}</strong><br>
                Email: ${user.email}<br>
                Phone: ${user.phone}<br>
                Website: ${user.website}
                <hr>
            `;

            userList.appendChild(li);

        });

    } catch (error) {

        userList.innerHTML = "<li>Error loading users.</li>";

    }

}