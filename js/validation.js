export function validateForm() {
  const getVal = (id) => document.getElementById(id).value.trim();

  const name = getVal('name');
  const scientific = getVal('scientific');
  const quantity = getVal('quantity');
  const price = getVal('price');
  const image = getVal('image');

  const textRegex = /^[a-zA-ZÀ-ÿ0-9\s'-]{2,50}$/;
  const qtyRegex = /^\d+$/;
  const priceRegex = /^\d+(\.\d{1,2})?$/;
  const urlRegex = /^https?:\/\/.+\..+/;

  let valid = true;

  function check(id, isValid, message) {
    document.getElementById(`err-${id}`).textContent = isValid ? '' : message;
    if (!isValid) valid = false;
  }

  check('name', textRegex.test(name), 'Nom invalide');
  check('scientific', textRegex.test(scientific), 'Nom scientifique invalide');
  check('quantity', qtyRegex.test(quantity), 'Quantité invalide');
  check('price', priceRegex.test(price) && Number(price) > 0, 'Prix invalide');
  check('image', !image || urlRegex.test(image), 'URL invalide');

  return valid;
}