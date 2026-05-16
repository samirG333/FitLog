import React from 'react';

export default function ConfirmModal({ show, onClose, onConfirm, title, message, confirmText = "Delete", isDanger = true }) {
  if (!show) return null;

  return (
    <div className="modal d-block d-flex align-items-center justify-content-center" style={{ backgroundColor: "rgba(0, 0, 0, 0.6)", zIndex: 1100, backdropFilter: "blur(4px)" }}>
      <div className="modal-dialog w-100 border-0 shadow-lg" style={{ maxWidth: "400px" }}>
        <div className="modal-content border-0 rounded-4 overflow-hidden">
          
          <div className="modal-header border-0 pt-4 px-4 pb-2 justify-content-center">
            <h5 className="modal-title fw-bold text-center">{title}</h5>
          </div>

          <div className="modal-body px-4 text-center text-secondary">
            {message}
          </div>

          <div className="modal-footer border-0 p-4 d-flex justify-content-center gap-2">
            <button 
              type="button" 
              className="btn fw-bold px-4 py-2 rounded-3" 
              style={{ backgroundColor: "#f8f9fa", color: "#6c757d", border: "1px solid #dee2e6" }} 
              onClick={onClose}
            >
              Cancel
            </button>
            <button 
              type="button" 
              className="btn text-white fw-bold px-4 py-2 rounded-3 shadow-sm" 
              style={{ backgroundColor: isDanger ? "#dc3545" : "#7b2cbf", border: "none" }} 
              onClick={onConfirm}
            >
              {confirmText}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}