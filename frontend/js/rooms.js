let rooms = [];

function addRoom(){

    let roomNo = document.getElementById("roomNo").value;
    let roomType = document.getElementById("roomType").value;
    let price = document.getElementById("price").value;
    let status = document.getElementById("status").value;

    if(roomNo==="" || roomType==="" || price===""){
        alert("Please fill all fields");
        return;
    }

    rooms.push({
        roomNo,
        roomType,
        price,
        status
    });

    displayRooms();

    document.getElementById("roomNo").value="";
    document.getElementById("roomType").value="";
    document.getElementById("price").value="";
}

function displayRooms(){

    let tbody = document.querySelector("#roomTable tbody");

    tbody.innerHTML="";

    rooms.forEach((room,index)=>{

        tbody.innerHTML+=`

        <tr>

        <td>${room.roomNo}</td>

        <td>${room.roomType}</td>

        <td>₹${room.price}</td>

        <td>${room.status}</td>

        <td>

        <button class="edit" onclick="editRoom(${index})">
        Edit
        </button>

        <button class="delete" onclick="deleteRoom(${index})">
        Delete
        </button>

        </td>

        </tr>

        `;

    });

}

function deleteRoom(index){

    rooms.splice(index,1);

    displayRooms();

}

function editRoom(index){

    let room=rooms[index];

    document.getElementById("roomNo").value=room.roomNo;

    document.getElementById("roomType").value=room.roomType;

    document.getElementById("price").value=room.price;

    document.getElementById("status").value=room.status;

    rooms.splice(index,1);

    displayRooms();

}

function searchRoom(){

    let value=document.getElementById("search").value.toLowerCase();

    let rows=document.querySelectorAll("#roomTable tbody tr");

    rows.forEach(row=>{

        let text=row.innerText.toLowerCase();

        row.style.display=text.includes(value)?"":"none";

    });

}