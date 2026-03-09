
const DeleteConfirmation = ({ studentName, onConfirm, onCancel }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Confirm Delete</h3>
        <p>Are you sure you want to delete <strong>{studentName}</strong>?</p>
        <p className="warning">This action cannot be undone.</p>
        <div className="modal-actions">
          <button onClick={onConfirm} className="btn-danger">Delete</button>
          <button onClick={onCancel} className="btn-secondary">Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmation;