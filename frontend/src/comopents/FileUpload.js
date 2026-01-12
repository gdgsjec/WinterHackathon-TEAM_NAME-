import React from "react";
import axios from "axios";

function FileUpload({ setResult }) {
  const handleUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axios.post(
        "http://localhost:8000/analyze",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setResult(response.data);
    } catch (err) {
      alert("Error uploading file");
    }
  };

  return (
    <div>
      <input type="file" accept="application/pdf" onChange={handleUpload} />
    </div>
  );
}

export default FileUpload;
