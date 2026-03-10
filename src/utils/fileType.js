function getFileType(file) {
  if (file.mimetype === "application/pdf") {
    return "pdf";
  }

  if (file.mimetype.startsWith("image/")) {
    return "image";
  }

  return "unknown";
}

module.exports = { getFileType };
