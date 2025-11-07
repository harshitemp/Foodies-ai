import React, { useState } from 'react';
import './MenuItem.css';

const MenuItem = ({ 
  item, 
  onEdit, 
  onDelete, 
  onToggleAvailability, 
  isEditing, 
  onStartEdit, 
  onCancelEdit 
}) => {
  const [editData, setEditData] = useState({ ...item });

  const handleSave = () => {
    onEdit(item._id, editData);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  if (isEditing) {
    return (
      <div className="menu-item editing">
        <div className="edit-form">
          <input
            type="text"
            name="name"
            value={editData.name}
            onChange={handleChange}
            placeholder="Item name"
          />
          <textarea
            name="description"
            value={editData.description}
            onChange={handleChange}
            placeholder="Description"
            rows="2"
          />
          <input
            type="number"
            name="price"
            value={editData.price}
            onChange={handleChange}
            placeholder="Price"
          />
          <div className="form-actions">
            <button onClick={handleSave} className="save-btn">Save</button>
            <button onClick={onCancelEdit} className="cancel-btn">Cancel</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="menu-item">
      <div className="item-image">
        <img src={item.image} alt={item.name} />
        <div className={`availability ${item.available ? 'available' : 'unavailable'}`}>
          {item.available ? 'Available' : 'Unavailable'}
        </div>
      </div>
      
      <div className="item-details">
        <h3 className="item-name">{item.name}</h3>
        <p className="item-description">{item.description}</p>
        <div className="item-meta">
          <span className="item-price">₹{item.price}</span>
          <span className="prep-time">{item.preparationTime} mins</span>
        </div>
      </div>

      <div className="item-actions">
        <button 
          className={`toggle-btn ${item.available ? 'disable' : 'enable'}`}
          onClick={() => onToggleAvailability(item._id, item.available)}
        >
          {item.available ? 'Disable' : 'Enable'}
        </button>
        <button className="edit-btn" onClick={onStartEdit}>
          Edit
        </button>
        <button className="delete-btn" onClick={() => onDelete(item._id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default MenuItem;