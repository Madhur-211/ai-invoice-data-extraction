function normalizeDate(dateString) {
  if (!dateString) return null;

  // remove spaces
  dateString = dateString.trim();

  // case: AI removed separators (13072025)
  if (/^\d{8}$/.test(dateString)) {
    return `${dateString.slice(0, 2)}-${dateString.slice(2, 4)}-${dateString.slice(4)}`;
  }

  // case: AI returned 1307-2025
  if (/^\d{4}-\d{4}$/.test(dateString)) {
    return `${dateString.slice(0, 2)}-${dateString.slice(2, 4)}-${dateString.slice(5)}`;
  }

  return dateString;
}

module.exports = { normalizeDate };
