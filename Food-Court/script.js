// Campus Food Court - JavaScript Lab Task 03

// MODULE 1: Variables and Scope
const canteenName = "Campus Food Court";
const gstRate = 0.05;
const discountRate = 0.10;
const foodPrices = {
  "Veg Fried Rice": 80,
  "Chicken Biryani": 150,
  "Masala Dosa": 60,
  "Sandwich": 50,
  "Fresh Juice": 40
};
let cart = {};

function exploreScope() {
  var oldStyle = "var variable";
  let cartItems = Object.keys(cart).length;
  const fixedName = canteenName;

  function functionScope() {
    let billAmount = 500;
    console.log("Function scope bill:", billAmount);
  }

  if (true) {
    let blockMessage = "This is block scope";
    const blockGST = gstRate;
    console.log(blockMessage, blockGST);
  }

  function outerCart() {
    let totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    function innerCart() {
      console.log("Lexical scope - cart quantity:", totalItems);
    }
    innerCart();
  }

  console.log(oldStyle, cartItems, fixedName);
  functionScope();
  outerCart();
  alert("Variable and scope examples executed. Open the Console (F12) to see results.");
}

// MODULE 2: Functions
function calculateSubtotal(price, quantity) {
  return price * quantity;
}
const calculateGST = function(amount) {
  return amount * gstRate;
};
const calculateDiscount = amount => amount * discountRate;

function showWelcome() {
  console.log("Welcome to " + canteenName);
}

(function initializeApp() {
  console.log(canteenName + " initialized successfully.");
})();

function runFunctionExamples(type) {
  if (type === "declaration") {
    console.log("Function Declaration -", calculateSubtotal(100, 2));
    alert("Function Declaration: 100 × 2 = " + calculateSubtotal(100, 2));
  } else if (type === "expression") {
    console.log("Function Expression - GST:", calculateGST(500));
    alert("Function Expression: 5% GST on ₹500 = ₹" + calculateGST(500));
  } else if (type === "arrow") {
    console.log("Arrow Function - Discount:", calculateDiscount(500));
    alert("Arrow Function: 10% discount on ₹500 = ₹" + calculateDiscount(500));
  } else if (type === "anonymous") {
    console.log("Anonymous function callback executed.");
    alert("Anonymous function executed as an event callback.");
  } else if (type === "iife") {
    (function() {
      console.log("IIFE executed immediately.");
      alert("IIFE runs immediately when it is defined.");
    })();
  }
}

// MODULE 3: Events
const foodMenu = document.getElementById("foodMenu");
const eventOutput = document.getElementById("eventOutput");

foodMenu.addEventListener("click", function(event) {
  if (event.target.classList.contains("add-btn")) {
    addToCart(event.target.dataset.item);
  }
});

document.getElementById("searchFood").addEventListener("input", function() {
  const searchText = this.value.toLowerCase();
  const cards = document.querySelectorAll(".food-card");
  let visible = 0;
  cards.forEach(card => {
    const match = card.dataset.name.toLowerCase().includes(searchText);
    card.hidden = !match;
    if (match) visible++;
  });
  document.getElementById("menuCount").textContent = visible + " choices found";
  document.getElementById("noResults").hidden = visible !== 0;
});

const mouseDemo = document.getElementById("mouseDemo");
mouseDemo.addEventListener("mouseover", () => {
  mouseDemo.classList.add("active");
  eventOutput.textContent = "Mouseover event detected!";
});
mouseDemo.addEventListener("mouseout", () => {
  mouseDemo.classList.remove("active");
  eventOutput.textContent = "Mouseout event detected!";
});
mouseDemo.addEventListener("dblclick", () => {
  eventOutput.textContent = "Double-click event detected!";
});

document.addEventListener("keydown", event => {
  document.getElementById("keyboardOutput").textContent = "Keyboard event: " + event.key;
});
document.getElementById("eventInput").addEventListener("input", function() {
  eventOutput.textContent = "Input event: " + this.value;
});
document.getElementById("keyboardInput").addEventListener("focus", function() {
  this.style.background = "#f5f7ed";
  document.getElementById("keyboardOutput").textContent = "Focus event detected.";
});
document.getElementById("keyboardInput").addEventListener("blur", function() {
  this.style.background = "#fffdf8";
  document.getElementById("keyboardOutput").textContent = "Blur event detected.";
});

// MODULE 4: Event Handling and Event Triggers
const triggerOutput = document.getElementById("triggerOutput");
const triggerButton = document.getElementById("triggerBtn");
function triggerMessage() {
  triggerOutput.textContent = "Click event handler executed!";
  console.log("Click event triggered.");
}
triggerButton.addEventListener("click", triggerMessage);

document.getElementById("autoAddBtn").addEventListener("click", function() {
  document.querySelector('.add-btn[data-item="Veg Fried Rice"]').click();
  triggerOutput.textContent = "click() automatically clicked Add to Cart.";
});

document.getElementById("removeListenerBtn").addEventListener("click", function() {
  triggerButton.removeEventListener("click", triggerMessage);
  triggerOutput.textContent = "The click event listener was removed. Try Trigger event.";
});

document.getElementById("customEventBtn").addEventListener("click", function() {
  const customEvent = new CustomEvent("cartNotice", {
    detail: { message: "Custom event: cart section notified!" }
  });
  document.dispatchEvent(customEvent);
});
document.addEventListener("cartNotice", function(event) {
  triggerOutput.textContent = event.detail.message;
  console.log(event.detail.message);
});

// MODULE 5: Popup Boxes
document.getElementById("alertBtn").addEventListener("click", () => {
  alert("Welcome to Campus Food Court!");
});
document.getElementById("confirmBtn").addEventListener("click", () => {
  const result = confirm("Do you want to place your order?");
  document.getElementById("popupOutput").textContent = result ? "You confirmed the order." : "Order cancelled.";
});
document.getElementById("promptBtn").addEventListener("click", () => {
  const customerName = prompt("Please enter your name:");
  document.getElementById("popupOutput").textContent = customerName ? "Welcome, " + customerName + "!" : "No name entered.";
});

// FOOD MENU AND SHOPPING CART
function addToCart(item) {
  cart[item] = (cart[item] || 0) + 1;
  updateCart();
  console.log(item + " added to cart.");
}

function changeQuantity(item, change) {
  cart[item] += change;
  if (cart[item] <= 0) delete cart[item];
  updateCart();
}

function removeItem(item) {
  delete cart[item];
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const entries = Object.entries(cart);
  const totalQuantity = entries.reduce((sum, [, qty]) => sum + qty, 0);
  document.getElementById("cartCount").textContent = totalQuantity + (totalQuantity === 1 ? " item" : " items");

  if (entries.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. Add something tasty! 🍽️</p>';
  } else {
    cartItems.innerHTML = entries.map(([item, qty]) => `
      <div class="cart-row">
        <div><strong>${item}</strong><small>₹${foodPrices[item]} each</small></div>
        <div class="qty-control">
          <button aria-label="Decrease quantity" onclick="changeQuantity('${item}', -1)">−</button>
          <strong>${qty}</strong>
          <button aria-label="Increase quantity" onclick="changeQuantity('${item}', 1)">+</button>
        </div>
        <strong class="line-total">₹${foodPrices[item] * qty}</strong>
        <button class="remove-btn" onclick="removeItem('${item}')">Remove</button>
      </div>`).join("");
  }

  const subtotal = entries.reduce((sum, [item, qty]) => sum + calculateSubtotal(foodPrices[item], qty), 0);
  const gst = calculateGST(subtotal);
  const discount = calculateDiscount(subtotal);
  const total = subtotal + gst - discount;
  document.getElementById("subtotal").textContent = "₹" + subtotal.toFixed(2);
  document.getElementById("gst").textContent = "₹" + gst.toFixed(2);
  document.getElementById("discount").textContent = "−₹" + discount.toFixed(2);
  document.getElementById("grandTotal").textContent = "₹" + total.toFixed(2);
}

document.getElementById("placeOrder").addEventListener("click", function() {
  const quantity = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  if (quantity === 0) {
    alert("Your cart is empty. Please add food items first.");
    return;
  }
  const confirmed = confirm("Do you want to place this order?");
  if (confirmed) {
    const customerName = prompt("Please enter your name:");
    if (customerName && customerName.trim()) {
      alert("Thank you, " + customerName.trim() + "! Your order has been placed successfully.");
      console.log("Order placed for:", customerName, cart);
      document.getElementById("popupOutput").textContent = "Order placed successfully for " + customerName + ".";
      cart = {};
      updateCart();
      document.dispatchEvent(new CustomEvent("orderPlaced", {
        detail: { customer: customerName.trim(), status: "Success" }
      }));
    } else {
      alert("Please enter your name to complete the order.");
    }
  } else {
    alert("Your order was cancelled.");
  }
});

document.addEventListener("orderPlaced", event => {
  console.log("Custom orderPlaced event:", event.detail);
});

showWelcome();
