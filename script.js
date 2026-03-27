// let employees = [
//     {id: 1, name: "Nguyễn Văn An", date: "12/05/1990", email: "an.nguyen@company.vn", address: "12 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội"},
//     {id: 2, name: "Trần Thị Bích", date: "23/08/1995", email: "bich.tran@company.vn", address: "45 Nguyễn Huệ, Quận 1, TP. HCM"},
//     {id: 3, name: "Lê Minh Cường", date: "03/11/1988", email: "cuong.le@company.vn", address: "78 Trần Phú, Hải Châu, Đà Nẵng"},
// ]

// localStorage.setItem("employees", JSON.stringify(employees));

function saveData() {
    localStorage.setItem("employees", JSON.stringify(employees));
    renderEmployee(employees);
}

let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editId = null; 
function renderEmployee(data = employees) {
    let tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";
    employees.forEach(employee => {
        tableBody.innerHTML += `
        <tr id="row-NVMN2GOVDBY3X">
                <td>${employee.id}</td>
                <td class="td-name">${employee.name}</td>
                <td>${employee.date}</td>
                <td class="td-email">${employee.email}</td>
                <td>${employee.address}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="editEmployee(${employee.id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-delete" onclick="deleteEmployee(${employee.id})">✕ Xóa</button>
                  </div>
                </td>
              </tr>
        `
    });
}

function addEmployee() {
    let inputName = document.getElementById("inputName").value.trim();
    let inputDob = document.getElementById("inputDob").value.trim();
    let inputEmail = document.getElementById("inputEmail").value.trim();
    let inputAddress = document.getElementById("inputAddress").value.trim();

    if(inputName == ""|| inputDob == ""|| inputEmail == ""|| inputAddress == ""){
        alert("vui lòng nhập đầy đủ thông tin không, ko để chống");
        return;
    }

    let checkName = employees.find(em => em.name === inputName);
    if(checkName){
        alert("không nhập trùng tên");
        return;
    }

    if(editId === null){
        let newEmployee = {
            id: employees.length != 0 ? employees[employees.length - 1].id + 1 : 1,
            name: inputName,
            date: inputDob,
            email: inputEmail,
            address: inputAddress,
        }

        employees.push(newEmployee);
    }else{
        const index = employees.findIndex(s => s.id === editId);
        employees[index].name = inputName;
        employees[index].date = inputDob;
        employees[index].email= inputEmail;
        employees[index].address = inputAddress;
        
        editId = null;
        document.getElementById('formTitle').innerText = "Thêm Nhân Viên";
        document.getElementById('btnSubmit').innerText = "Thêm Nhân viên";
    }

    saveData();
    resertFom();
}

function deleteEmployee(id) {
    employees = employees.filter(s => s.id !== id);
    saveData();
    alert("xóa thành công");
}

// let data = prompt("...").toLocaleLowerCase
// .includes(keyword)
function findEmployee() {
    const keyword = document.getElementById("searchInput").value.toLowerCase();
    const filtered = employees.filter(em => 
        em.name.toLowerCase().includes(keyword)
    );

    console.log(filtered);
    // lỗi ở phần render ko hiển thị được nhưng mà không biết lỗi ở đâu nên chưa fix đc
    renderEmployee(filtered);
}
// findEmployee();
function editEmployee(id) {
    const employee = employees.find(s => s.id === id);
    if (employee) {
        document.getElementById("inputName").value = employee.name;
        document.getElementById("inputDob").value = employee.date;
        document.getElementById("inputEmail").value = employee.email;
        document.getElementById("inputAddress").value = employee.address;
        document.getElementById("formTitle").innerText = "📝 Sửa data nhân viên";
        document.getElementById("btnSubmit").innerText = "Cập nhật";
        editId = id; 
    }
}

function resertFom() {
    document.getElementById("inputName").value = "";
    document.getElementById("inputDob").value = "";
    document.getElementById("inputEmail").value = "";
    document.getElementById("inputAddress").value = "";
}
renderEmployee(employees);