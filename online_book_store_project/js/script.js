let cart = [];
let total = 0;
function addToCart(title, price){
  cart.push({title, price});
  total += price;
  displayCart();
}
function displayCart(){
  const cartItems = document.getElementById('cartItems');
  cartItems.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.title} - ₹${item.price}`;
    cartItems.appendChild(li);
  });
  document.getElementById('total').textContent = total;
}
function searchBooks(){
  const input = document.getElementById('searchBox').value.toLowerCase();
  const cards = document.querySelectorAll('.book-card');
  cards.forEach(card => {
    const text = card.innerText.toLowerCase();
    card.style.display = text.includes(input) ? 'block' : 'none';
  });
}
function validateForm(){
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const message = document.getElementById('message').value.trim();
  if(name === '' || email === '' || phone === '' || message === ''){
    alert('Please fill all fields before submitting.');
    return false;
  }
  return true;
}
function toggleMenu(){
  document.getElementById('navLinks').classList.toggle('active');
}
