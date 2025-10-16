import React, { useState } from "react";
import { API } from "../../service/api";

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    console.log("Selected File:", selectedFile);
    if (selectedFile) {
      console.log("File Type:", selectedFile.type);
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file before uploading.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    console.log("FormData Keys:", [...formData.keys()]);

    try {
      const response = await API.uploadFile(formData);
      console.log("Upload API Response:", response);

      if (response.isSuccess) {
        setImageUrl(response.data);
      } else {
        console.error("Upload failed:", response);
        alert("Upload failed: " + (response.msg || "Unknown error"));
      }
    } catch (err) {
      console.error("Unexpected Error during upload:", err);
      alert("Something went wrong while uploading. Check console for details.");
    }
  };

  return (
    <div>
      <h2>Upload Image</h2>

      <input type="file" accept="image/*" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>

      {imageUrl && (
        <div>
          <p>Uploaded Image:</p>
          <img src={imageUrl} alt="Uploaded" width="200px" />
        </div>
      )}
    </div>
  );
};

export default FileUpload;
