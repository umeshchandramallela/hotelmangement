let customers = [];

function addCustomer(){

    const id = document.getElementById("customerId").value;
    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("phone").value;
    const email = document.getElementById("email").value;

    if(id==="" || name==="" || phone==="" || email===""){
        alert("Please fill all fields");
        return;
    }

    customers.push({
        id,
        name,
        phone,
        email
    });

    displayCustomers();

    document.getElementById("customerId").value="";
    document.getElementById("customerName").value="";
    document.getElementById("phone").value="";
    document.getElementById("email").value="";
}

function displayCustomers(){

    const tbody = document.querySelector("#customerTable tbody");

    tbody.innerHTML="";

    customers.forEach((customer,index)=>{

        tbody.innerHTML += `
        <tr>
            <td>${customer.id}</td>
            <td>${customer.name}</td>
            <td>${customer.phone}</td>
            <td>${customer.email}</td>
            <td>
                <button class="edit" onclick="editCustomer(${index})">Edit</button>
                <button class="delete" onclick="deleteCustomer(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

function deleteCustomer(index){
    customers.splice(index,1);
    displayCustomers();
}

function editCustomer(index){

    const customer = customers[index];

    document.getElementById("customerId").value = customer.id;
    document.getElementById("customerName").value = customer.name;
    document.getElementById("phone").value = customer.phone;
    document.getElementById("email").value = customer.email;

    customers.splice(index,1);

    displayCustomers();
}

function searchCustomer(){

    const value = document.getElementById("search").value.toLowerCase();

    const rows = document.querySelectorAll("#customerTable tbody tr");

    rows.forEach(row=>{

        row.style.display = row.innerText.toLowerCase().includes(value)
            ? ""
            : "none";

    });

}