
// ================= DATA =================
let customers = JSON.parse(localStorage.getItem("customers")) || [];
let editId = null;

// ================= SAVE =================
function save(){
  localStorage.setItem("customers", JSON.stringify(customers));
}

// ================= ADD / UPDATE =================
function addCustomer(){

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let chest = document.getElementById("chest").value;
  let waist = document.getElementById("waist").value;
  let sleeve = document.getElementById("sleeve").value;

  if(!name || !phone){
    alert("Fill required fields!");
    return;
  }

  if(editId){

    customers = customers.map(c => 
      c.id === editId ? {id:editId, name, phone, chest, waist, sleeve} : c
    );

    editId = null;

  } else {

    customers.push({
      id: Date.now(),
      name,
      phone,
      chest,
      waist,
      sleeve
    });
  }

  save();
  clearForm();
  showData();
}

// ================= SHOW =================
function showData(){

  let table = document.getElementById("tableData");
  table.innerHTML = "";

  customers.forEach(c => {

    table.innerHTML += `
      <tr>
        <td>${c.name}</td>
        <td>${c.phone}</td>
        <td>${c.chest}</td>
        <td>${c.waist}</td>
        <td>${c.sleeve}</td>
        <td>
          <button onclick="editCustomer(${c.id})">Edit</button>
          <button onclick="deleteCustomer(${c.id})">Delete</button>
          <button onclick="printSlip(${c.id})">Print / PDF</button>
        </td>
      </tr>
    `;
  });
}

// ================= DELETE =================
function deleteCustomer(id){
  customers = customers.filter(c => c.id !== id);
  save();
  showData();
}

// ================= EDIT =================
function editCustomer(id){

  let c = customers.find(c => c.id === id);

  document.getElementById("name").value = c.name;
  document.getElementById("phone").value = c.phone;
  document.getElementById("chest").value = c.chest;
  document.getElementById("waist").value = c.waist;
  document.getElementById("sleeve").value = c.sleeve;

  editId = id;
}

// ================= SEARCH =================
function searchCustomer(){

  let value = document.getElementById("search").value.toLowerCase();

  let filtered = customers.filter(c =>
    c.name.toLowerCase().includes(value)
  );

  let table = document.getElementById("tableData");
  table.innerHTML = "";

  filtered.forEach(c => {

    table.innerHTML += `
      <tr>
        <td>${c.name}</td>
        <td>${c.phone}</td>
        <td>${c.chest}</td>
        <td>${c.waist}</td>
        <td>${c.sleeve}</td>
        <td>
          <button onclick="editCustomer(${c.id})">Edit</button>
          <button onclick="deleteCustomer(${c.id})">Delete</button>
          <button onclick="printSlip(${c.id})">Print / PDF</button>
        </td>
      </tr>
    `;
  });
}

// ================= RESET FORM =================
function clearForm(){
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("chest").value = "";
  document.getElementById("waist").value = "";
  document.getElementById("sleeve").value = "";

  editId = null;
}

// ================= PRINT + DOWNLOAD PDF STYLE =================
function printSlip(id){

  let c = customers.find(item => item.id === id);

  let win = window.open("", "_blank");

  win.document.write(`
    <html>
    <head>
      <title>Tailor Invoice</title>
      <style>
        body{font-family:Arial;text-align:center;padding:20px}
        .box{border:2px solid black;padding:20px;margin:auto;width:60%}
      </style>
    </head>

    <body>
      <div class="box">
        <h2>🧵 Tailor Invoice</h2>
        <hr>
        <p><b>Name:</b> ${c.name}</p>
        <p><b>Phone:</b> ${c.phone}</p>
        <p><b>Chest:</b> ${c.chest}</p>
        <p><b>Waist:</b> ${c.waist}</p>
        <p><b>Sleeve:</b> ${c.sleeve}</p>
      </div>

      <br>

      <button onclick="window.print()">🖨 Print</button>

      <script>
        // simple download HTML (PDF alternative)
        function download(){
          let blob = new Blob([document.body.innerHTML], {type:"text/html"});
          let a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "invoice.html";
          a.click();
        }
      <\/script>

    </body>
    </html>
  `);

  win.document.close();
}

// ================= INIT =================
showData();