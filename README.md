AI Invoice Data Extraction System

Project Overview

This project is an AI-powered document processing system that extracts structured information from invoices and other semi-structured financial documents.
The system processes messy documents such as PDF invoices and scanned images, extracts relevant information using OCR and AI-based parsing, and returns structured data in JSON format.
The goal is to reliably extract key invoice fields even when document formats vary.

Features

Extracts structured data from invoices and billing documents

Supports PDF and image inputs

Handles messy or inconsistent document formats

Uses OCR for scanned documents

Uses AI-based parsing for flexible field extraction

Returns structured JSON output

Includes data validation and normalization

Extracted Fields

The system extracts the following fields:

Invoice Number

Date

Vendor / Supplier

Total Amount

Example output:

{
"invoice_number": "INV-81751",
"date": "2025-07-12",
"vendor": "Summit Freight Systems",
"amount": 3578.92,
"confidence": {
"invoice_number": 0.9,
"date": 0.8,
"vendor": 0.9,
"amount": 0.9
}
}

System Architecture

Upload File
↓
File Type Detection
↓
PDF Parsing / OCR
↓
Text Extraction
↓
AI-Based Field Extraction
↓
Post Processing
• Date normalization
• Field validation
↓
Structured JSON Output

Tech Stack

Backend

Node.js

Express.js

Document Processing

pdf-parse (PDF text extraction)

Tesseract.js (OCR for images)

AI Parsing

Groq LLM API (LLaMA model)

API Endpoint

Extract Invoice Data

POST /extract

Request

Upload a document using multipart/form-data

file: invoice.pdf

Supported file types:

PDF

PNG

JPG

JPEG

Example Response

{
"success": true,
"data": {
"invoice_number": "INV-81751",
"date": "2025-07-12",
"vendor": "Summit Freight Systems",
"amount": 3578.92,
"confidence": {
"invoice_number": 0.9,
"date": 0.8,
"vendor": 0.9,
"amount": 0.9
}
}
}

Installation

Clone the repository:

git clone https://github.com/Madhur-211/ai-invoice-data-extraction

cd ai-data-extraction-system

Install dependencies:

npm install

Create environment file:

.env

Add your API key:

GROQ_API_KEY=your_api_key

Start the server:

npm run dev

Server will run on:

http://localhost:3000

Handling Inconsistent Documents

The system handles different document formats using:

PDF text extraction for digital invoices

OCR fallback for scanned documents

AI-based parsing to adapt to varying layouts

This hybrid approach enables the system to work with multiple invoice templates without template-specific rules.

Possible Future Improvements

Table extraction for invoice line items

Support for additional document formats

Document classification before extraction

Confidence scoring based on multiple extraction methods

Support for additional fields (tax, currency, etc.)

Author

Madhur Gupta
