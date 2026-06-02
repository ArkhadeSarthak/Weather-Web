import React from "react";
import "./ErrorAlert.css";
import { X } from "react-bootstrap-icons";

const ErrorAlert = ({ message, onClose }) => {
  return (
    <div className="error-alert">
      <div className="error-content">
        <div className="error-icon">⚠️</div>
        <div className="error-message-section">
          <h5>Error</h5>
          <p>{message}</p>
        </div>
        <button className="error-close" onClick={onClose}>
          <X size={20} />
        </button>
      </div>
    </div>
  );
};

export default ErrorAlert;
