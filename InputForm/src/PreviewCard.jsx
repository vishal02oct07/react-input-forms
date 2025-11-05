import React, { useState } from 'react';
import './PreviewCard.css'; // Optional: for styling

function PreviewCard() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="container">
      <form className="form">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
        />
      </form>

      <div className="preview-card">
        <h3>Preview Card Component</h3>
        <p><strong>Name:</strong> {formData.name || '—'}</p>
        <p><strong>Email:</strong> {formData.email || '—'}</p>
        <p><strong>Message:</strong> {formData.message || '—'}</p>
      </div>
    </div>
  );
}

export default PreviewCard;