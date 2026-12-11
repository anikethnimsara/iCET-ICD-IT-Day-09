let customerList = JSON.parse(localStorage.getItem("customerList")) || [];

function addCustomerOnAction() {
    // alert("Add Customer");

    let customer = {
        id: document.getElementById("txtId").value,
        name: document.getElementById("txtname").value,
        age: document.getElementById("txtage").value,
        address: document.getElementById("txtaddress").value
    }
    customerList.push(customer);
    localStorage.setItem("customerList", JSON.stringify(customerList));
    loadTableOnAction();


}

function searchCustomerOnAction() {
    let id = document.getElementById("txtId").value;

    let custoemr = customerList.find(customer => customer.id === id);

    if (custoemr) {
        document.getElementById("txtname").value = custoemr.name;
        document.getElementById("txtage").value = custoemr.age;
        document.getElementById("txtaddress").value = custoemr.address;
    } else {
        alert("Customer Not Found");
    }
}

function deleteCustomerOnAction() {
    // alert("Delete Customer");

    let id = document.getElementById("txtId").value;

    let index = customerList.findIndex(c => c.id === id);

    if (index !== -1) {
        customerList.splice(index, 1);
        localStorage.setItem("customerList", JSON.stringify(customerList));
        loadTableOnAction();
    } else {
        alert("Customer Not Found");
    }
}

function updateCustomerOnAction() {
    let id = document.getElementById("txtId").value;

    let custoemr = customerList.find(customer => customer.id === id);

    if (custoemr) {
        custoemr.name = document.getElementById("txtname").value;
        custoemr.age = document.getElementById("txtage").value;
        custoemr.address = document.getElementById("txtaddress").value;

        localStorage.setItem("customerList", JSON.stringify(customerList));
        loadTableOnAction();
    } else {
        alert("Customer Not Found");
    }

}

function clearStorageOnAction() {
    customerList = [];
    localStorage.clear();
    loadTableOnAction()
}

function loadTableOnAction() {
    // alert("Load Table");
    let tblbody = "";

    customerList.forEach(customer => {
        tblbody += `
       <tr> 
        <td>${customer.id}</td>
        <td>${customer.name}</td>
        <td>${customer.age}</td>
        <td>${customer.address}</td>
       </tr>
        `
    });
    document.getElementById("tblCustomer").innerHTML = tblbody;
}