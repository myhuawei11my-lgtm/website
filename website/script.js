// Mobile Menu
Const menuBtn = document.getElementById(“menuBtn”);
Const navLinks = document.getElementById(“navLinks”);

menuBtn.addEventListener(“click”, () => {
  navLinks.classList.toggle(“active”);
});

// Search Services
Const searchInput = document.getElementById(“searchInput”);
Const serviceItems = document.querySelectorAll(“.service-item”);

searchInput.addEventListener(“input”, () => {
  const value = searchInput.value.toLowerCase();

  serviceItems.forEach((item) => {
    const title = item.getAttribute(“data-title”).toLowerCase();
    item.style.display = title.includes(value) ? “block” : “none”;
  });
});

// Cart System
Const cartBtn = document.getElementById(“cartBtn”);
Const cartModal = document.getElementById(“cartModal”);
Const closeCart = document.getElementById(“closeCart”);
Const cartItemsBox = document.getElementById(“cartItems”);
Const cartCount = document.getElementById(“cartCount”);
Const cartTotal = document.getElementById(“cartTotal”);
Const checkoutBtn = document.getElementById(“checkoutBtn”);

Let cart = [];

// Open/Close Cart
cartBtn.addEventListener(“click”, () => {
  cartModal.classList.add(“active”);
});

closeCart.addEventListener(“click”, () => {
  cartModal.classList.remove(“active”);
});

cartModal.addEventListener(“click”, € => {
  if (e.target === cartModal) {
    cartModal.classList.remove(“active”);
  }
});

// Add to cart buttons
Document.querySelectorAll(“.add-to-cart”).forEach((btn) => {
  Btn.addEventListener(“click”, () => {
    Const name = btn.getAttribute(“data-name”);
    Const price = Number(btn.getAttribute(“data-price”));

    Cart.push({ name, price });
    renderCart();
  });
});

// Render cart
Function renderCart() {
  cartItemsBox.innerHTML = “”;

  if (cart.length === 0) {
    cartItemsBox.innerHTML = `<p style=”color:rgba(255,255,255,0.7); text-align:center;”>السلة فاضية 🛒</p>`;
  }

  Let total = 0;

  Cart.forEach((item, index) => {
    Total += item.price;

    Const div = document.createElement(“div”);
    div.className = “cart-item”;
    div.innerHTML = `
      <div>
        <h4>${item.name}</h4>
        <small>${item.price} جنيه</small>
      </div>
      <button class=”remove-btn” onclick=”removeItem(${index})”>حذف</button>
    `;

    cartItemsBox.appendChild(div);
  });

  cartCount.textContent = cart.length;
  cartTotal.textContent = total;
}

// Remove item
Function removeItem(index) {
  Cart.splice(index, 1);
  renderCart();
}
Window.removeItem = removeItem;

// Checkout
checkoutBtn.addEventListener(“click”, () => {
  if (cart.length === 0) {
    alert(“السلة فاضية! ضيف باقة الأول 😄”);
    return;
  }

  Const total = cart.reduce((sum, item) => sum + item.price, 0);

  Alert(`تم تجهيز طلبك ✅\nالإجمالي: ${total} جنيه\nهتتواصل معاك على الواتساب!`);

  Cart = [];
  renderCart();
  cartModal.classList.remove(“active”);
});

// Contact Form
Const contactForm = document.getElementById(“contactForm”);
Const formMsg = document.getElementById(“formMsg”);

contactForm.addEventListener(“submit”, € => {
  e.preventDefault();

  const name = document.getElementById(“name”).value.trim();
  const email = document.getElementById(“email”).value.trim();
  const message = document.getElementById(“message”).value.trim();

  if (!name || !email || !message) {
    formMsg.textContent = “من فضلك املى البيانات كلها ✅”;
    return;
  }

  formMsg.textContent = `تم الإرسال يا ${name} ✅ هرد عليك قريباً!`;
  contactForm.reset();
});

