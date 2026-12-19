const searchInput = document.querySelector("#search-input");
const statusMsg = document.querySelector("#status-msg");
const userList = document.querySelector("#user-list");

let allUsers = [];

function renderUsers(users) {
    userList.innerHTML = "";

    if (users.length === 0) {
        statusMsg.textContent = "No users found.";
        return;
    }

    statusMsg.textContent = "Showing " + users.length + " user(s)";

    users.forEach(function (user) {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>City:</strong> ${user.address.city}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
        `;

        userList.appendChild(card);
    });
}

async function fetchUsers() {
    statusMsg.textContent = "Loading users...";
    statusMsg.className = "";

    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!res.ok) {
            throw new Error("HTTP error: " + res.status);
        }

        allUsers = await res.json();
        renderUsers(allUsers);
    } catch (error) {
        console.log("Error:", error);
        statusMsg.textContent = "Failed to load users. Please try again.";
        statusMsg.className = "error";
    }
}

searchInput.addEventListener("input", function (e) {
    const query = e.target.value.trim().toLowerCase();

    const filtered = allUsers.filter(function (user) {
        return (
            user.name.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query) ||
            user.address.city.toLowerCase().includes(query)
        );
    });

    renderUsers(filtered);
});

fetchUsers();