// script.js

// Cart array to store products
let cart = [];

// Attach event listeners to all 'Add to Cart' buttons
document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('button');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const product = button.closest('.product');
      const name = product.querySelector('h3').innerText;
      const price = product.querySelector('p').innerText;
      const img = product.querySelector('img').src;

      // Add to cart array
      cart.push({ name, price, img });

      alert(`${name} added to cart!`);
      console.log(cart); // For debugging
    });
  });
});
