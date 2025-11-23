import React from 'react'
import '../Styles/DForm.css'
const DeletForm = ({title,message,open, onClose, onConfirm}) => {
    if(!open)return null;
  return (
    <div className="modal-overlay">
        <div className="modal-box">
            <h2>{title}</h2>
            <p>{message}</p>
        <div className="modal-btns">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="delete-btn" onClick={onConfirm}>Confirm</button>
        </div>

        </div>
    </div>
  )
}

export default DeletForm