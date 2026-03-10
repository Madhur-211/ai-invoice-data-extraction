const { processDocument } = require("../services/extraction.service");

async function extractDocument(req, res) {
  try {
    const file = req.file;

    if (!file) {
      return res
        .status(400)
        .json({ error: "File upload required. Field name must be 'file'" });
    }

    const result = await processDocument(file);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
}

module.exports = { extractDocument };
