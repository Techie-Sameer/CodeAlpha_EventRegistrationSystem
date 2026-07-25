const eventsContainer = document.getElementById("events");
const eventSelect = document.getElementById("eventSelect");
const registrationForm = document.getElementById("registrationForm");
const message = document.getElementById("message");

// Load Events
async function loadEvents() {

    const response = await fetch("/events");
    const events = await response.json();

    eventsContainer.innerHTML = "";
    eventSelect.innerHTML = "";

    events.forEach(event => {

        eventsContainer.innerHTML += `
            <div class="event-card">
                <h3>${event.title}</h3>

                <p><strong>Description:</strong> ${event.description}</p>

                <p><strong>Date:</strong>
                    ${new Date(event.date).toLocaleDateString()}
                </p>

                <p><strong>Location:</strong> ${event.location}</p>

                <p><strong>Available Seats:</strong> ${event.availableSeats}</p>
            </div>
        `;

        eventSelect.innerHTML += `
            <option value="${event._id}">
                ${event.title}
            </option>
        `;
    });

}

// Register User
registrationForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        eventId: eventSelect.value
    };

    const response = await fetch("/registrations", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(data)

    });

    const result = await response.json();

    if (response.ok) {

        message.style.color = "green";
        message.textContent = "Registration Successful!";

        registrationForm.reset();

        loadEvents();

    } else {

        message.style.color = "red";
        message.textContent = result.message;

    }

});

loadEvents();