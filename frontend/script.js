console.log("Frontend loaded");

const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const resultBox = document.getElementById("result");
const loading = document.getElementById("loading");

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("dragover");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("dragover");
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("dragover");

  const file = e.dataTransfer.files[0];
  fileInput.files = e.dataTransfer.files;
});

async function uploadFile() {
  const file = fileInput.files[0];

  if (!file) {
    alert("Please select a file");
    return;
  }

  loading.classList.remove("hidden");
  resultBox.textContent = "";

  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await fetch("/extract", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    resultBox.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    resultBox.textContent = "Error: " + err.message;
  }

  loading.classList.add("hidden");
}
