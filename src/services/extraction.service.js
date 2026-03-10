const { getFileType } = require("../utils/fileType");
const { normalizeDate } = require("../utils/dateNormalizer");
const { validateInvoiceNumber } = require("../utils/fieldValidator");
const { extractPDFText } = require("./pdf.service");
const {
  extractImageText,
  extractTextFromPDFUsingOCR,
} = require("./ocr.service");
const { extractFieldsWithAI } = require("./ai.service");

async function processDocument(file) {
  let text;

  const type = getFileType(file);
  console.log("Detected file type:", type);

  try {
    if (type === "pdf") {
      text = await extractPDFText(file.path);
    } else if (type === "image") {
      text = await extractImageText(file.path);
    } else {
      throw new Error("Unsupported file type");
    }
  } catch (error) {
    console.log("PDF parsing failed. Using OCR pipeline...");

    if (type === "pdf") {
      text = await extractTextFromPDFUsingOCR(file.path);
    } else {
      throw error;
    }
  }

  console.log("Extracted text length:", text.length);
  const structuredData = await extractFieldsWithAI(text);

  structuredData.date = normalizeDate(structuredData.date);
  // Validate invoice number
  structuredData.invoice_number = validateInvoiceNumber(
    text,
    structuredData.invoice_number,
  );

  console.log("AI result:", structuredData);
  return structuredData;
}

module.exports = { processDocument };
