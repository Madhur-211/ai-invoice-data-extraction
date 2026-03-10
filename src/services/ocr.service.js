const Tesseract = require("tesseract.js");
const { exec } = require("child_process");
const path = require("path");
const fs = require("fs");
const pdfPoppler = require("pdf-poppler");

async function convertPDFToImage(pdfPath) {
  const outputDir = path.join(__dirname, "../../uploads");

  const options = {
    format: "png",
    out_dir: outputDir,
    out_prefix: "page",
    page: null,
  };

  await pdfPoppler.convert(pdfPath, options);

  const imagePath = path.join(outputDir, "page-1.png");

  return imagePath;
}

async function extractImageText(filePath) {
  const result = await Tesseract.recognize(filePath, "eng");

  return result.data.text;
}

async function extractTextFromPDFUsingOCR(pdfPath) {
  const imagePath = await convertPDFToImage(pdfPath);

  const text = await extractImageText(imagePath);

  return text;
}

module.exports = {
  extractImageText,
  extractTextFromPDFUsingOCR,
};
