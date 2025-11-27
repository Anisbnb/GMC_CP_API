import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UserList.css';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/users')
      .then(response => {
        setListOfUser(response.data);
      })
      .catch(error => {
        console.error('Erreur lors de la récupération des utilisateurs:', error);
      });
  }, []);

  return (
    <div className="user-list-container">
      <h1 className="user-list-title">Liste des Utilisateurs</h1>
      <div className="user-list">
        {listOfUser.map(user => (
          <div key={user.id} className="user-card">
            <div className="user-info">
              <h2 className="user-name">{user.name}</h2>
              <p className="user-username">@{user.username}</p>
              <p className="user-email">{user.email}</p>
              <p className="user-phone">{user.phone}</p>
              <p className="user-website">{user.website}</p>
            </div>
            <div className="user-address">
              <h3>Adresse</h3>
              <p>{user.address.street}, {user.address.suite}</p>
              <p>{user.address.city}, {user.address.zipcode}</p>
            </div>
            <div className="user-company">
              <h3>Entreprise</h3>
              <p>{user.company.name}</p>
              <p className="company-catchphrase">"{user.company.catchPhrase}"</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;

