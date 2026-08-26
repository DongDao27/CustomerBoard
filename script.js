var products = [];

var fields = {
    customerName: document.getElementById("customerName"),
    productId: document.getElementById("productId"),
    productName: document.getElementById("productName"),
    quantity: document.getElementById("quantity"),
    price: document.getElementById("price")
};

document.getElementById("saveBtn").addEventListener("click", save);
document.getElementById("showBtn").addEventListener("click", show);
document.getElementById("resetBtn").addEventListener("click", reset);

function save() {
    var product = {
        customerName: fields.customerName.value.trim(),
        productId: fields.productId.value.trim(),
        productName: fields.productName.value.trim(),
        quantity: Number(fields.quantity.value),
        price: Number(fields.price.value)
    };

    if (!product.customerName || !product.productId || !product.productName) {
        alert("Please fill in customer name, product ID, and product name.");
        return;
    }

    if (product.quantity <= 0 || product.price <= 0) {
        alert("Please enter quantity and price greater than zero.");
        return;
    }

    products.push(product);
    reset();
}

function show() {
    var rows = "";

    for (var index = 0; index < products.length; index++) {
        var product = products[index];
        var amount = product.quantity * product.price;
        var discount = amount * 0.15;
        var total = amount - discount;

        rows += "<tr>";
        rows += "<td>" + (index + 1) + "</td>";
        rows += "<td>" + escapeHtml(product.customerName) + "</td>";
        rows += "<td>" + escapeHtml(product.productId) + "</td>";
        rows += "<td>" + escapeHtml(product.productName) + "</td>";
        rows += "<td>" + product.quantity + "</td>";
        rows += "<td>" + product.price + "</td>";
        rows += "<td>" + formatNumber(discount) + "</td>";
        rows += "<td>" + formatNumber(amount) + "</td>";
        rows += "<td>" + formatNumber(total) + "</td>";
        rows += "</tr>";
    }

    document.getElementById("productRows").innerHTML = rows;
}

function reset() {
    fields.customerName.value = "";
    fields.productId.value = "";
    fields.productName.value = "";
    fields.quantity.value = "";
    fields.price.value = "";
    fields.customerName.focus();
}

function formatNumber(value) {
    return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function escapeHtml(value) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}
