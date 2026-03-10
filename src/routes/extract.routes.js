const express = require("express");
const multer = require("multer");
const { extractDocument } = require("../controllers/extract.controller");

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), extractDocument);

module.exports = router;
