function validateForm() {
  const name = document.getElementById('name').value.trim();
  const scientific = document.getElementById('scientific').value.trim();
  const quantity = document.getElementById('quantity').value.trim();
  const price = document.getElementById('price').value.trim();
  const image = document.getElementById('image').value.trim();

  const textRegex = /^[a-zA-ZÀ-ÿ0-9\s'-]{2,50}$/;
  const qtyRegex = /^\d+$/;
  const priceRegex = /^\d+(\.\d{1,2})?$/;
  const urlRegex = /^https?:\/\/.+\..+/;

  let valid = true;

  document.getElementById('err-name').textContent = textRegex.test(name) ? '' : 'Nom invalide';
  if (!textRegex.test(name)) valid = false;

  document.getElementById('err-scientific').textContent = textRegex.test(scientific) ? '' : 'Nom scientifique invalide';
  if (!textRegex.test(scientific)) valid = false;

  document.getElementById('err-quantity').textContent = qtyRegex.test(quantity) ? '' : 'Quantité invalide';
  if (!qtyRegex.test(quantity)) valid = false;

  const isPriceOk = priceRegex.test(price) && Number(price) > 0;
  document.getElementById('err-price').textContent = isPriceOk ? '' : 'Prix invalide';
  if (!isPriceOk) valid = false;

  const isUrlOk = !image || urlRegex.test(image);
  document.getElementById('err-image').textContent = isUrlOk ? '' : 'URL invalide';
  if (!isUrlOk) valid = false;

  return valid;
}