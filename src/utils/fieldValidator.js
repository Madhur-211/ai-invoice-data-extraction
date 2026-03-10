function validateInvoiceNumber(text, aiValue) {
  const regex = /INV-\d+/i;

  const match = text.match(regex);

  if (match) {
    return match[0];
  }

  return aiValue;
}

module.exports = { validateInvoiceNumber };
