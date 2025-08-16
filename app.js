// JavaScript for Heart Icon Functionality

// Array to store IDs of favorited items
document.addEventListener("DOMContentLoaded", () => {
  const hearts = document.querySelectorAll(".heart");
  const favoritesCountElement = document.querySelector(".favorites-count");

  let favoritesCount = 0;

  hearts.forEach((heart) => {
    heart.addEventListener("click", () => {
      if (heart.classList.contains("favorited")) {
        // Remove from favorites
        heart.classList.remove("favorited");
        favoritesCount--;
      } else {
        // Add to favorites
        heart.classList.add("favorited");
        favoritesCount++;
      }

      // Update the count display
      if (favoritesCountElement) {
        favoritesCountElement.textContent = favoritesCount;
      }
    });
  });
});


let cart = [];

// Function to add products to the cart
function addToCart(productName, price) {
  // Check if the product is already in the cart
  const existingProductIndex = cart.findIndex(item => item.name === productName);

  if (existingProductIndex !== -1) {
    // Product already exists in the cart, update quantity and total price
    cart[existingProductIndex].quantity += 1;
  } else {
    // Add a new product to the cart
    cart.push({ name: productName, price: price, quantity: 1 });
  }
  // Update the cart display
  updateCartDisplay();
}

// Function to update the cart display
function updateCartDisplay() {
  const cartElement = document.getElementById("cart");
  const cartTotalElement = document.getElementById("cartTotal");
  cartElement.innerHTML = ''; // Clear previous cart items
  let total = 0;

  // Display the cart items
  if (cart.length === 0) {
    cartElement.innerHTML = '<p class="cart-header">Cart is empty</p>';
  } else {
    cart.forEach(item => {
      cartElement.innerHTML += `<div class="cart-item">
        <span>${item.name}</span> - ₹${item.price.toFixed(2)} x ${item.quantity}
      </div>`;
      total += item.price * item.quantity;
    });
    cartTotalElement.innerHTML = `Total: ₹${total.toFixed(2)}`;
  }
}

//  navigating to the cart section
document.addEventListener("DOMContentLoaded", () => {
  const cartIcon = document.querySelector('.nav-cart'); // Adjust the selector to match your cart icon class/id
  const cartSection = document.querySelector('.cart-container'); // Adjust the selector for your cart section

  cartIcon.addEventListener('click', () => {
    if (cartSection) {
      // Scroll smoothly to the cart section
      cartSection.scrollIntoView({ behavior: "smooth" });
    } else {
      console.error("Cart section not found!");
    }
  });
});

const searchBox = document.querySelector('.search-box');
const searchBtn = document.querySelector('.search-btn');
const search = document.querySelector('.search');
const closeBtn = document.querySelector('.close-btn');

searchBtn.addEventListener('click', function () {
  console.log(search.classList.contains('active'));
  if (search.classList.contains('active')) {
    searchBox.value = ''
  }
  else {
    search.classList.add('active');
    searchBox.focus();
  }
})

closeBtn.addEventListener('click', function () {
  search.classList.remove('active');
  searchBox.value = '';
})

// Example products in the cart (retrieved from localStorage)
const cartItems = JSON.parse(localStorage.getItem('cart')) || [];

// Function to render cart items
function renderCartItems() {
  const cartList = document.querySelector('.cart-items');
  cartList.innerHTML = ''; // Clear existing items

  cartItems.forEach((item, index) => {
    const listItem = document.createElement('li');
    listItem.classList.add('cart-item');
    listItem.innerHTML = `
            <span class="cart-item-name">${item.name}</span>
            <span class="cart-item-price">${item.price}</span>
            <button class="remove-from-cart" data-index="${index}">
                <img src="dustbin-icon.png" alt="Remove" class="dustbin-icon">
            </button>
        `;
    cartList.appendChild(listItem);
  });
}

// Initial render of the cart
renderCartItems();


// Function to handle adding/removing favorites
document.addEventListener('DOMContentLoaded', () => {
  const favoriteButtons = document.querySelectorAll('.heart-icon');
  const favoritesKey = 'favoritesList';

  // Load favorites from localStorage
  let favorites = JSON.parse(localStorage.getItem(favoritesKey)) || [];

  // Update button appearance based on favorites
  favoriteButtons.forEach(button => {
    const parent = button.closest('.item'); // Assuming .item is the class for each product/section
    const itemId = parent.dataset.id; // Unique ID for the item
    if (favorites.includes(itemId)) {
      button.classList.add('favorited');
    }
  });

  // Add event listener to each favorite button
  favoriteButtons.forEach(button => {
    button.addEventListener('click', () => {
      const parent = button.closest('.item'); // Get the item container
      const itemId = parent.dataset.id; // Get the unique ID
      const itemDetails = {
        id: itemId,
        title: parent.querySelector('.item-title').textContent, // Adjust as needed
        image: parent.querySelector('img').src, // Adjust as needed
        description: parent.querySelector('.item-description').textContent, // Adjust as needed
      };

      // Toggle favorite status
      if (favorites.some(item => item.id === itemId)) {
        // Remove from favorites
        favorites = favorites.filter(item => item.id !== itemId);
        button.classList.remove('favorited');
      } else {
        // Add to favorites
        favorites.push(itemDetails);
        button.classList.add('favorited');
      }

      // Save updated favorites to localStorage
      localStorage.setItem(favoritesKey, JSON.stringify(favorites));
    });
  });
});


//search for blinds
document.addEventListener("DOMContentLoaded", () => {
  const searchBox = document.querySelector(".search-box");

  if (!searchBox) {
    console.error("Search box not found in the DOM.");
    return;
  }

  searchBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      const query = searchBox.value.trim().toLowerCase();


      const sectionMap = {
        "pvc blinds": "pvc-blinds",
        "zebra blinds": "zebra-blinds",
        "roller blinds": "roller-blinds",
        "roman blinds": "roman-blinds"
      };

      const sectionId = sectionMap[query];

      if (sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        } else {
          console.error("Section exists in map but not found in DOM.");
        }
      } else {
        alert("Section not found! Try valid terms like 'PVC blinds'.");
      }

      searchBox.value = ""; // Clear the search box
    }
  });
});









