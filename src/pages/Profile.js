import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    // Try to load user from localStorage
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      if (userData.firstName && userData.lastName) {
        return {
          name: `${userData.firstName} ${userData.lastName}`,
          email: userData.email,
          imageUrl: userData.imageUrl || 'https://via.placeholder.com/150'
        };
      }
      return {
        ...userData,
        imageUrl: userData.imageUrl || 'https://via.placeholder.com/150'
      };
    }
    return {
      name: 'Guest User',
      email: 'guest@example.com',
      imageUrl: 'https://via.placeholder.com/150'
    };
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleEdit = () => {
    setIsEditing(!isEditing);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUser(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    setIsEditing(false);
    // Save user data to localStorage
    localStorage.setItem('user', JSON.stringify(user));
    console.log('Saved user data:', user);
  };

  const handleLogout = () => {
    // Clear user data from localStorage
    localStorage.removeItem('user');
    // Redirect to login page
    navigate('/login');
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-header">
          <img src={user.imageUrl} alt="Profile" className="profile-avatar" />
          <h1 className="profile-name">{user.name}</h1>
        </div>

        <div className="profile-details">
          {isEditing ? (
            <>
              <div className="profile-field">
                <label>Name:</label>
                <input
                  type="text"
                  name="name"
                  value={user.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="profile-field">
                <label>Email:</label>
                <input
                  type="email"
                  name="email"
                  value={user.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="profile-field">
                <label>Profile Image URL:</label>
                <input
                  type="url"
                  name="imageUrl"
                  value={user.imageUrl}
                  onChange={handleInputChange}
                  placeholder="https://example.com/your-image.jpg"
                />
              </div>
            </>
          ) : (
            <>
              <div className="profile-info">
                <span className="info-label">Email:</span>
                <span className="info-value">{user.email}</span>
              </div>
            </>
          )}
        </div>

        <div className="profile-actions">
          {isEditing ? (
            <>
              <button className="btn btn-save" onClick={handleSave}>Save</button>
              <button className="btn btn-cancel" onClick={handleEdit}>Cancel</button>
            </>
          ) : (
            <>
              <button className="btn btn-edit" onClick={handleEdit}>Edit Profile</button>
              <button className="btn btn-logout" onClick={handleLogout}>Logout</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
