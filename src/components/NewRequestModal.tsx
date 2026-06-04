import React, { useState } from 'react';

interface NewRequestModalProps {
  onClose: () => void;
  onSubmit: (data: any) => void;
}

export const NewRequestModal: React.FC<NewRequestModalProps> = ({ onClose, onSubmit }) => {
  const [toolName, setToolName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ toolName });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <h3>New Request</h3>
        <form onSubmit={handleSubmit}>
          <label>Tool Name</label>
          <input value={toolName} onChange={e => setToolName(e.target.value)} required />
          <button type="submit" className="btn-primary btn-xs">Submit</button>
        </form>
        <button onClick={onClose} className="btn-secondary btn-xs">Cancel</button>
      </div>
    </div>
  );
};
