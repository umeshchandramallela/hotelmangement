let employees = [];

function addEmployee(){

    const emp = {
        id: document.getElementById("empId").value,
        name: document.getElementById("empName").value,
        department: document.getElementById("department").value,
        designation: document.getElementById("designation").value,
        salary: document.getElementById("salary").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value
    };

    if(
        !emp.id ||
        !emp.name ||
        !emp.department ||
        !emp.designation ||
        !emp.salary ||
        !emp.phone ||
        !emp.email
    ){
        alert("Please fill all fields");
        return;
    }

    employees.push(emp);

    displayEmployees();

    document.querySelectorAll(".form-container input, .form-container select")
        .forEach(field => field.value = "");
}

function displayEmployees(){

    const tbody = document.querySelector("#employeeTable tbody");

    tbody.innerHTML = "";

    employees.forEach((emp,index)=>{

        tbody.innerHTML += `
        <tr>
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.department}</td>
            <td>${emp.designation}</td>
            <td>₹${emp.salary}</td>
            <td>${emp.phone}</td>
            <td>${emp.email}</td>
            <td>
                <button class="edit" onclick="editEmployee(${index})">Edit</button>
                <button class="delete" onclick="deleteEmployee(${index})">Delete</button>
            </td>
        </tr>`;
    });
}

function editEmployee(index){

    const emp = employees[index];

    document.getElementById("empId").value = emp.id;
    document.getElementById("empName").value = emp.name;
    document.getElementById("department").value = emp.department;
    document.getElementById("designation").value = emp.designation;
    document.getElementById("salary").value = emp.salary;
    document.getElementById("phone").value = emp.phone;
    document.getElementById("email").value = emp.email;

    employees.splice(index,1);

    displayEmployees();
}

function deleteEmployee(index){

    employees.splice(index,1);

    displayEmployees();
}

function searchEmployee(){

    const search = document.getElementById("search").value.toLowerCase();

    document.querySelectorAll("#employeeTable tbody tr").forEach(row=>{

        row.style.display = row.innerText.toLowerCase().includes(search)
            ? ""
            : "none";

    });

}