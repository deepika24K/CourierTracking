const BASE_URL = "http://localhost:8081/api/shipments";

// ===================================
// Book Shipment
// ===================================

function bookShipment() {

    const shipment = {

        senderName: document.getElementById("senderName").value,
        senderAddress: document.getElementById("senderAddress").value,
        receiverName: document.getElementById("receiverName").value,
        receiverAddress: document.getElementById("receiverAddress").value,
        mobileNumber: document.getElementById("mobileNumber").value,
        pickupLocation: document.getElementById("pickupLocation").value,
        destination: document.getElementById("destination").value,
        weight: parseFloat(document.getElementById("weight").value),
        courierAgent: document.getElementById("courierAgent").value

    };

    fetch(BASE_URL, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(shipment)

    })

    .then(response => {

        if (!response.ok) {
            throw new Error("Booking Failed");
        }

        return response.json();

    })

    .then(data => {

        alert("Shipment Booked Successfully!\n\nTracking ID : " + data.trackingId);

        document.querySelectorAll(".form-box input").forEach(input => input.value = "");

    })

    .catch(error => {

        alert("Error Booking Shipment");
        console.log(error);

    });

}


// ===================================
// Track Shipment
// ===================================

function trackShipment() {

    const trackingId = document.getElementById("trackingId").value.trim();

    if (trackingId == "") {

        alert("Please Enter Tracking ID");
        return;

    }

    fetch(BASE_URL + "/" + trackingId)

    .then(response => {

        if (!response.ok) {

            throw new Error("Shipment Not Found");

        }

        return response.json();

    })

    .then(data => {

        document.getElementById("result").style.display = "block";

        document.getElementById("tId").innerHTML = data.trackingId;
        document.getElementById("sender").innerHTML = data.senderName;
        document.getElementById("receiver").innerHTML = data.receiverName;
        document.getElementById("status").innerHTML = data.currentStatus;
        document.getElementById("pickup").innerHTML = data.pickupLocation;
        document.getElementById("destination").innerHTML = data.destination;
        document.getElementById("agent").innerHTML = data.courierAgent;
        document.getElementById("weight").innerHTML = data.weight;
        document.getElementById("booking").innerHTML = new Date(data.bookingDate).toLocaleString();
        document.getElementById("delivery").innerHTML = new Date(data.estimatedDeliveryDate).toLocaleDateString();
		let historyHTML = "";

		data.statusHistory.forEach(item => {

		    historyHTML += `
		        <div style="padding:10px; margin:10px 0; border-left:5px solid #0b5ed7; background:#f8f9fa;">

		            <b>${item.status}</b><br>

		            📍 ${item.location}<br>

		            🕒 ${new Date(item.updatedTime).toLocaleString()}

		        </div>
		    `;

		});

		document.getElementById("history").innerHTML = historyHTML;
		document.getElementById("stepBooked").classList.remove("active");
		document.getElementById("stepPicked").classList.remove("active");
		document.getElementById("stepTransit").classList.remove("active");
		document.getElementById("stepDelivery").classList.remove("active");

		document.getElementById("stepBooked").classList.add("active");

		if(data.currentStatus=="Picked Up"){

		document.getElementById("stepPicked").classList.add("active");

		}

		if(data.currentStatus=="In Transit"){

		document.getElementById("stepPicked").classList.add("active");
		document.getElementById("stepTransit").classList.add("active");

		}

		if(data.currentStatus=="Out For Delivery"){

		document.getElementById("stepPicked").classList.add("active");
		document.getElementById("stepTransit").classList.add("active");

		}

		if(data.currentStatus=="Delivered"){

		document.getElementById("stepPicked").classList.add("active");
		document.getElementById("stepTransit").classList.add("active");
		document.getElementById("stepDelivery").classList.add("active");

		}
    })

    .catch(error => {

        document.getElementById("result").style.display = "none";

        alert("Shipment Not Found");

        console.log(error);

    });

}



// ===================================
// Load All Shipments
// ===================================

function loadShipments() {

    fetch(BASE_URL)

    .then(response => response.json())

    .then(data => {

        let booked = 0;
        let transit = 0;
        let delivered = 0;

        let table = "";

        data.forEach(s => {

            if (s.currentStatus == "Booked")
                booked++;

            if (s.currentStatus == "In Transit")
                transit++;

            if (s.currentStatus == "Delivered")
                delivered++;

            table += `

<tr>

<td>${s.trackingId}</td>

<td>${s.senderName}</td>

<td>${s.receiverName}</td>

<td>

<select id="status-${s.trackingId}">

<option ${s.currentStatus=="Booked"?"selected":""}>Booked</option>

<option ${s.currentStatus=="Picked Up"?"selected":""}>Picked Up</option>

<option ${s.currentStatus=="In Transit"?"selected":""}>In Transit</option>

<option ${s.currentStatus=="Out For Delivery"?"selected":""}>Out For Delivery</option>

<option ${s.currentStatus=="Delivered"?"selected":""}>Delivered</option>

</select>

</td>

<td>${s.destination}</td>

<td>

<button onclick="updateStatus('${s.trackingId}')">Update</button>

<button onclick="deleteShipment('${s.trackingId}')">Delete</button>

</td>

</tr>

`;

        });

        if(document.getElementById("shipmentTable")){
            document.querySelector("#shipmentTable tbody").innerHTML = table;
        }

        if(document.getElementById("totalShipments")){

            document.getElementById("totalShipments").innerHTML = data.length;
            document.getElementById("bookedCount").innerHTML = booked;
            document.getElementById("transitCount").innerHTML = transit;
            document.getElementById("deliveredCount").innerHTML = delivered;

        }

    })

    .catch(error => {

        console.log(error);

    });

}



// ===================================
// Update Status
// ===================================

function updateStatus(id){

    let status=document.getElementById("status-"+id).value;

    fetch(BASE_URL+"/"+id+"/status",{

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            status:status,
            location:"Updated By Admin"

        })

    })

    .then(response=>response.json())

    .then(data=>{

        alert("Status Updated Successfully");

        loadShipments();

    })

    .catch(error=>{

        console.log(error);

    });

}



// ===================================
// Delete Shipment
// ===================================

function deleteShipment(id){

    if(confirm("Delete Shipment?")){

        fetch(BASE_URL+"/"+id,{

            method:"DELETE"

        })

        .then(response=>response.text())

        .then(msg=>{

            alert(msg);

            loadShipments();

        })

        .catch(error=>{

            console.log(error);

        });

    }

}



// ===================================
// Search Shipment
// ===================================

function searchShipment(){

    let box = document.getElementById("searchBox");

    if(box==null){

        return;

    }

    let id=box.value.trim();

    if(id==""){

        loadShipments();

        return;

    }

    fetch(BASE_URL+"/"+id)

    .then(response=>{

        if(!response.ok){

            throw new Error("Shipment Not Found");

        }

        return response.json();

    })

    .then(data=>{

        let table=`

<tr>

<td>${data.trackingId}</td>

<td>${data.senderName}</td>

<td>${data.receiverName}</td>

<td>${data.currentStatus}</td>

<td>${data.destination}</td>

<td>Found</td>

</tr>

`;

        document.querySelector("#shipmentTable tbody").innerHTML=table;

    })

    .catch(()=>{

        alert("Shipment Not Found");

    });

}
// =========================
// Contact Enquiry
// =========================

function sendEnquiry(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let subject=document.getElementById("subject").value;
let message=document.getElementById("message").value;

if(name=="" || email=="" || subject=="" || message==""){

alert("Please fill all fields.");

return;

}

alert("Thank you, "+name+"!\n\nYour enquiry has been submitted successfully.\nOur team will contact you soon.");

document.getElementById("name").value="";
document.getElementById("email").value="";
document.getElementById("subject").value="";
document.getElementById("message").value="";

}