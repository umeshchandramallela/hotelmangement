let payments = [];

function addPayment() {

    const payment = {
        paymentId: document.getElementById("paymentId").value,
        bookingId: document.getElementById("bookingId").value,
        customerName: document.getElementById("customerName").value,
        amount: document.getElementById("amount").value,
        method: document.getElementById("paymentMethod").value,
        status: document.getElementById("paymentStatus").value,
        date: document.getElementById("paymentDate").value
    };

    if (
        !payment.paymentId ||
        !payment.bookingId ||
        !payment.customerName ||
        !payment.amount ||
        !payment.method ||
        !payment.status ||
        !payment.date
    ) {
        alert("Please fill all fields");
        return;
    }

    payments.push(payment);

    displayPayments();

    document.querySelectorAll("input, select").forEach(field => field.value = "");
}

function displayPayments() {

    const tbody = document.querySelector("#paymentTable tbody");

    tbody.innerHTML = "";

    payments.forEach((payment, index) => {

        tbody.innerHTML += `
        <tr>
            <td>${payment.paymentId}</td>
            <td>${payment.bookingId}</td>
            <td>${payment.customerName}</td>
            <td>₹${payment.amount}</td>
            <td>${payment.method}</td>
            <td>${payment.status}</td>
            <td>${payment.date}</td>
            <td>
                <button class="edit" onclick="editPayment(${index})">Edit</button>
                <button class="delete" onclick="deletePayment(${index})">Delete</button>
            </td>
        </tr>`;
    });
}

function editPayment(index) {

    const payment = payments[index];

    document.getElementById("paymentId").value = payment.paymentId;
    document.getElementById("bookingId").value = payment.bookingId;
    document.getElementById("customerName").value = payment.customerName;
    document.getElementById("amount").value = payment.amount;
    document.getElementById("paymentMethod").value = payment.method;
    document.getElementById("paymentStatus").value = payment.status;
    document.getElementById("paymentDate").value = payment.date;

    payments.splice(index, 1);

    displayPayments();
}

function deletePayment(index) {

    payments.splice(index, 1);

    displayPayments();
}

function searchPayment() {

    const search = document.getElementById("search").value.toLowerCase();

    document.querySelectorAll("#paymentTable tbody tr").forEach(row => {

        row.style.display =
            row.innerText.toLowerCase().includes(search)
                ? ""
                : "none";

    });

}