window.addEventListener('turbo:load', () => {
  const priceInput = document.getElementById("item-price");
  const addTaxDom = document.getElementById("add-tax-price");
  const profitDom = document.getElementById("profit");

  if (!priceInput || !addTaxDom || !profitDom) return;

  priceInput.addEventListener('input', () => {
    const inputValue = Number(priceInput.value);
    const tax = Math.floor(inputValue * 0.1);
    const profit = inputValue - tax;

    addTaxDom.textContent = tax.toLocaleString();
    profitDom.textContent = profit.toLocaleString();
  });
});