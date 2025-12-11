document.addEventListener("DOMContentLoaded", () => {
    const cartItemsContainer = document.getElementById("cart-items");
    const itemCountElement = document.getElementById("item-count");
    const originalPriceElement = document.getElementById("original-price");
    const discountedPriceElement = document.getElementById("discounted-price");
  
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
  
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
      itemCountElement.textContent = "0 items";
      originalPriceElement.textContent = "₹0";
      discountedPriceElement.textContent = "₹0";
      return;
    }
  
    let total = 0;
  
    cart.forEach((item) => {
      const itemEl = document.createElement("div");
      itemEl.classList.add("cart-item");
      itemEl.innerHTML = `
        <p><strong>${item.name}</strong> - ₹${item.price}</p>
      `;
      cartItemsContainer.appendChild(itemEl);
      total += item.price;
    });
  
    itemCountElement.textContent = `${cart.length} item${cart.length > 1 ? "s" : ""}`;
    originalPriceElement.textContent = `₹${(total + 100).toFixed(0)}`; // fake original price
    discountedPriceElement.textContent = `₹${total}`;
  });
  