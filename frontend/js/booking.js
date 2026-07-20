let bookings = [];

function addBooking() {

    const bookingId = document.getElementById("bookingId").value;
    const customerName = document.getElementById("customerName").value;
    const roomNumber = document.getElementById("roomNumber").value;
    const checkIn = document.getElementById("checkIn").value;
    const checkOut = document.getElementById("checkOut").value;
    const guests = document.getElementById("guests").value;

    if (
        bookingId === "" ||
        customerName === "" ||
        roomNumber === "" ||
        checkIn === "" ||
        checkOut === "" ||
        guests === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    bookings.push({
        bookingId,
        customerName,
        roomNumber,
        checkIn,
        checkOut,
        guests
    });

    displayBookings();

    document.getElementById("bookingId").value = "";
    document.getElementById("customerName").value = "";
    document.getElementById("roomNumber").value = "";
    document.getElementById("checkIn").value = "";
    document.getElementById("checkOut").value = "";
    document.getElementById("guests").value = "";
}

function displayBookings() {

    const tbody = document.querySelector("#bookingTable tbody");

    tbody.innerHTML = "";

    bookings.forEach((booking, index) => {

        tbody.innerHTML += `
        <tr>
            <td>${booking.bookingId}</td>
            <td>${booking.customerName}</td>
            <td>${booking.roomNumber}</td>
            <td>${booking.checkIn}</td>
            <td>${booking.checkOut}</td>
            <td>${booking.guests}</td>
            <td>
                <button class="edit" onclick="editBooking(${index})">Edit</button>
                <button class="delete" onclick="deleteBooking(${index})">Delete</button>
            </td>
        </tr>`;
    });
}

function editBooking(index) {

    const booking = bookings[index];

    document.getElementById("bookingId").value = booking.bookingId;
    document.getElementById("customerName").value = booking.customerName;
    document.getElementById("roomNumber").value = booking.roomNumber;
    document.getElementById("checkIn").value = booking.checkIn;
    document.getElementById("checkOut").value = booking.checkOut;
    document.getElementById("guests").value = booking.guests;

    bookings.splice(index, 1);

    displayBookings();
}

function deleteBooking(index) {

    bookings.splice(index, 1);

    displayBookings();
}

function searchBooking() {

    const value = document.getElementById("search").value.toLowerCase();

    const rows = document.querySelectorAll("#bookingTable tbody tr");

    rows.forEach(row => {

        row.style.display =
            row.innerText.toLowerCase().includes(value) ? "" : "none";

    });
}