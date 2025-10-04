document.addEventListener("DOMContentLoaded", () => {
  const products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Smartphone", price: 500 },
    { id: 3, name: "Headphones", price: 100 },
  ];

  let cart = JSON.parse(localStorage.getItem("")) || [];

  const productList = document.getElementById("product-list");
  const cartItems = document.getElementById("cart-items");
  const emptyCartMessage = document.getElementById("empty-cart");
  const cartTotalMessage = document.getElementById("cart-total");
  const totalPriceDisplay = document.getElementById("total-price");
  const checkOutBtn = document.getElementById("checkout-btn");

  products.forEach((product) => {
    const productdiv = document.createElement("div");
    productdiv.classList.add("product");
    productdiv.innerHTML = `
    <span>${product.name} - $${product.price.toFixed(2)}</span>
    <button data-id = ${product.id}> Add to cart</button>
    `;
    productList.appendChild(productdiv);
  });

  productList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const productId = parseInt(e.target.getAttribute("data-id"));
      const product = products.find((p) => p.id === productId);
      addToCart(product);
    }
  });

  function addToCart(product) {
    cart.push(product);
    renderCart(cart);
  }

  function renderCart() {
    cartItems.innerText = "";
    let totalPrice = 0;

    if (cart.length > 0) {
      emptyCartMessage.classList.add("hidden");
      cartTotalMessage.classList.remove("hidden");

      cart.forEach((item, index) => {
        totalPrice += item.price;
        const cartItem = document.createElement("div");
        cartItem.innerHTML = `
${item.name} - $${item.price.toFixed(2)}
<button>Delete</button>
 `;
        cartItem.querySelector("button").addEventListener("click", (e) => {
          e.stopPropagation();
          cart = cart.filter((c) => c.id === item.id);
          cartItem.remove();
          totalPrice -= item.price;
          totalPriceDisplay.textContent = `${totalPrice.toFixed(2)}`;
          savecart();
        });

        cartItems.appendChild(cartItem);
        totalPriceDisplay.textContent = `${totalPrice.toFixed(2)}`;
        savecart();
      });
    } else {
      emptyCartMessage.classList.remove("hidden");
      totalPriceDisplay.textContent = `0.00$`;
    }
  }
  checkOutBtn.addEventListener("click", () => {
    cart.length = 0;
    alert("checkout Succesfully");
    renderCart();
  });

  function savecart() {
    localStorage.setItem("cart", JSON.stringify(cart));
  }
});
