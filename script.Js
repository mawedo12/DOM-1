 document.addEventListener('DOMContentLoaded', () => {
      // Select the main container to use event delegation
      const cartItemsContainer = document.getElementById('cart-items');
      const cartTotalPriceDisplay = document.getElementById('cart-total-price');

      /**
       * Updates the total price for a single item and the overall cart total.
       * @param {HTMLElement} itemCard - The parent element of the item being updated.
       */
      const updateItemAndCartTotal = (itemCard) => {
        // Find the quantity, price, and item total display elements
        const quantityEl = itemCard.querySelector('.quantity-value');
        const priceEl = itemCard.querySelector('.item-price');
        const itemTotalEl = itemCard.querySelector('.item-total-price');

        // Parse the values
        const quantity = parseInt(quantityEl.textContent);
        const price = parseFloat(priceEl.dataset.price);

        // Calculate the new item total
        const newItemTotal = quantity * price;

        // Update the item's total price display, formatted to 2 decimal places
        itemTotalEl.textContent = newItemTotal.toFixed(2);
        
        // Recalculate the grand total for the entire cart
        updateCartTotal();
      };
      
      /**
       * Calculates and updates the total price of all items in the cart.
       */
      const updateCartTotal = () => {
        const itemTotalPrices = document.querySelectorAll('.item-total-price');
        let grandTotal = 0;
        
        // Iterate through all item total price spans and sum them up
        itemTotalPrices.forEach(totalPriceEl => {
          grandTotal += parseFloat(totalPriceEl.textContent);
        });

        // Update the main cart total display
        cartTotalPriceDisplay.textContent = grandTotal.toFixed(2);
      };

      // Use event delegation on the cart items container to handle all clicks
      cartItemsContainer.addEventListener('click', (event) => {
        const target = event.target;

        // --- Handle Quantity Buttons ---
        if (target.classList.contains('quantity-btn')) {
          // Find the parent item card and relevant elements
          const itemCard = target.closest('.item-card');
          const quantityEl = itemCard.querySelector('.quantity-value');
          let quantity = parseInt(quantityEl.textContent);

          if (target.classList.contains('plus-btn')) {
            quantity++;
          } else if (target.classList.contains('minus-btn')) {
            // Prevent quantity from going below 1
            if (quantity > 1) {
              quantity--;
            }
          }

          // Update the quantity display and recalculate prices
          quantityEl.textContent = quantity;
          updateItemAndCartTotal(itemCard);

        } 
        
        // --- Handle Like Button ---
        else if (target.classList.contains('heart-icon')) {
          // Toggle the 'liked' class on the heart icon
          target.classList.toggle('liked');
        } 
        
        // --- Handle Delete Button ---
        else if (target.classList.contains('delete-btn')) {
          // Find the parent item card and remove it from the DOM
          const itemCard = target.closest('.item-card');
          
          // Before removing, get the price to subtract from the total
          const priceToRemove = parseFloat(itemCard.querySelector('.item-total-price').textContent);
          
          // Remove the element
          itemCard.remove();
          
          // Update the total price after deletion
          updateCartTotal();
        }
      });

      // Initial calculation of the total price when the page loads
      updateCartTotal();
    });
