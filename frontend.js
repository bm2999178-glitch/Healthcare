<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>HealthSync Dashboard</title>

<style>
body {
  margin: 0;
  font-family: 'Segoe UI', sans-serif;
  display: flex;
  height: 100vh;
  background: #f4f6f9;
}

/* Sidebar */
.sidebar {
  width: 220px;
  background: #2b2e4a;
  color: white;
  padding: 20px;
}

.sidebar h2 {
  text-align: center;
}

.sidebar button {
  width: 100%;
  padding: 10px;
  margin-top: 15px;
  border: none;
  background: #e84545;
  color: white;
  border-radius: 8px;
  cursor: pointer;
}

/* Main Content */
.main {
  flex: 1;
  padding: 20px;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 15px;
  margin-bottom: 20px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

input {
  padding: 10px;
  width: 70%;
  border-radius: 8px;
  border: 1px solid #ccc;
}

button.upload {
  padding: 10px;
  background: #00adb5;
  color: white;
  border: none;
  border-radius: 8px;
  margin-left: 10px;
}

/* Timeline */
.timeline {
  border-left: 3px solid #00adb5;
  padding-left: 15px;
}

.record {
  margin-bottom: 15px;
  padding: 10px;
  background: #f1f1f1;
  border-radius: 10px;
}
</style>
</head>

<body>

<!-- Sidebar -->
<div class="sidebar">
  <h2>HealthSync</h2>
  <p> Patient Panel</p>
  <button onclick="loadRecords()">View Records</button>
</div>

<!-- Main Content -->
<div class="main">

  <!-- Upload Section -->
  <div class="card">
    <h3>Upload Medical Record</h3>
    <input type="text" id="record" placeholder="Enter diagnosis / prescription">
    <button class="upload" onclick="upload()">Upload</button>
  </div>

  <!-- Records Section -->
  <div class="card">
    <h3>Your Medical History</h3>
    <div id="records" class="timeline"></div>
  </div>

</div>

<script>
async function upload() {
  const record = document.getElementById("record").value;

  await fetch("http://localhost:5000/record", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ record })
  });

  alert("Record Uploaded");
  loadRecords();
}

async function loadRecords() {
  const res = await fetch("http://localhost:5000/records");
  const data = await res.json();

  const container = document.getElementById("records");
  container.innerHTML = "";

  data.forEach((rec, index) => {
    const div = document.createElement("div");
    div.className = "record";
    div.innerHTML = ` Record ${index + 1}: ${rec}`;
    container.appendChild(div);
  });
}
</script>

</body>
</html>
<input type="text" id="recordInput" placeholder="Enter diagnosis / prescription">
<button onclick="addRecord()">Upload</button>

<div id="history"></div>

<script>
function addRecord() {
    let input = document.getElementById("recordInput").value;

    if(input === "") {
        alert("Please enter something!");
        return;
    }

    let historyDiv = document.getElementById("history");

    let newItem = document.createElement("p");
    newItem.textContent = input;

    historyDiv.appendChild(newItem);

    document.getElementById("recordInput").value = "";
}
</script>