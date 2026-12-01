
let cartCount = 0;
let totalAmount = 0;

function addToCart(productName, price) {
    cartCount++;
    totalAmount += price;

    document.getElementById("cart-count").innerText = cartCount;

    alert(
        productName + " added to your cart!\n" +
        "Total Items: " + cartCount +
        "\nTotal Amount: ₹" + totalAmount
    );
}

// Product Search
const search = document.getElementById("search");

search.addEventListener("input", function() {
    let searchValue = search.value.toLowerCase();

    let products = document.querySelectorAll(".product");

    products.forEach(function(product) {
        let name = product.dataset.name;

        if (name.includes(searchValue)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
});

