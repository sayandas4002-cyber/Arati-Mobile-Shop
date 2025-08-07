function openForm(productName, price) {
  document.getElementById('orderForm').style.display = 'block';
  document.getElementById('productName').value = productName;
  document.getElementById('productPrice').value = price;
}
