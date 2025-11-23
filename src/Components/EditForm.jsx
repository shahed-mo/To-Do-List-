import React from 'react'

const EditForm = ({open,onClose,onConfirm,value,onChange}) => {
    if(!open)return null;
  return (
    <div className="modal-overlay">
        <div className="modal-box">
            <h2>Edit Task</h2>
            <input type="text" value={value} onChange={onChange}
            style={{padding: "12px 15px",fontSize:'16px',borderRadius:'10px',}}
            />
        <div className="modal-btns">
          <button className="cancel-btn" onClick={onClose}>Cancel</button>
          <button className="delete-btn" onClick={onConfirm}>Save</button>
        </div>

        </div>
    </div>
  )
}

export default EditForm