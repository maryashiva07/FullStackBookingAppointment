const form = document.querySelector("#bookingForm");
const usersContainer = document.querySelector("#users");


// INSERT USER
form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const phone = document.querySelector("#phone").value;

    const userData = {
        name,
        email,
        phone
    };

    try {

        const response = await fetch("/api/users", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Something went wrong");
            return;
        }

        alert("Appointment booked successfully!");

        form.reset();

        getUsers();

    } catch (error) {

        console.log("Error:", error);

    }
});


// GET ALL USERS
async function getUsers() {

    try {

        const response = await fetch("/api/users");

        const users = await response.json();

        usersContainer.innerHTML = "";

        users.forEach((user) => {

            const userCard = document.createElement("div");

            userCard.classList.add("user-card");

            userCard.innerHTML = `
                <h3>${user.name}</h3>

                <p>
                    <strong>Email:</strong>
                    ${user.email}
                </p>

                <p>
                    <strong>Phone:</strong>
                    ${user.phone}
                </p>

                <button
                    class="delete-btn"
                    onclick="deleteUser(${user.id})">
                    Delete
                </button>
            `;

            usersContainer.appendChild(userCard);

        });

    } catch (error) {

        console.log("Error fetching users:", error);

    }
}


// DELETE USER
async function deleteUser(id) {

    try {

        const response = await fetch(`/api/users/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        alert("User deleted successfully!");

        getUsers();

    } catch (error) {

        console.log("Error deleting user:", error);

    }
}


// Load users when page opens
getUsers();