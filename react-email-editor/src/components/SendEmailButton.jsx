import React from "react";
import { sendEmail } from "../utils/emailSender";

function SendEmailButton({ finalHtml }) {
  const handleSend = () => {
    sendEmail(finalHtml)
      .then(() => alert("Email sent successfully!"))
      .catch((err) => console.error(err));
  };

  return (
    <button onClick={handleSend} style={{
      padding: "10px 20px",
      background: "#4f46e5",
      color: "white",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer"
    }}>
      Send Email
    </button>
  );
}

export default SendEmailButton;