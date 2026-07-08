const products = [
    "Laptop",
    "Keyboard",
    "Mouse",
    "Monitor",
    "Headphones",
    "Speaker",
    "Mobile",
    "Tablet",
    "Camera",
    "Printer"
];

const searchInput = document.getElementById("searchInput");
const productList = document.getElementById("productList");

function displayProducts(productArray) {

    productList.innerHTML = "";

    if (productArray.length === 0) {
        productList.innerHTML = "<li>No products found.</li>";
        return;
    }

    productArray.forEach(function (product) {

        const li = document.createElement("li");
        li.textContent = product;
        productList.appendChild(li);

    });

}

displayProducts(products);

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(function (product) {
        return product.toLowerCase().includes(searchText);
    });

    displayProducts(filteredProducts);

});