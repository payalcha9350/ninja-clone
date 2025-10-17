import React from "react";

function Certificate() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>🎓 Certificate Page</h1>
      <p>This page will show your earned certificates or achievements.</p>

      <div style={{
        border: "2px solid #ccc",
        borderRadius: "10px",
        padding: "20px",
        width: "60%",
        margin: "20px auto",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)"
      }}>
        <h2>Example Certificate</h2>
        <p><strong>Name:</strong> Your Name</p>
        <p><strong>Course:</strong> Full Stack Web Development</p>
        <p><strong>Date:</strong> October 2025</p>
        <button style={{
          marginTop: "10px",
          padding: "10px 20px",
          border: "none",
          backgroundColor: "#4CAF50",
          color: "white",
          borderRadius: "5px",
          cursor: "pointer"
        }}>
          Download Certificate
        </button>
      </div>
    </div>
  );
}

export default Certificate;
