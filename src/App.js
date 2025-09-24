import React, { useState, useEffect } from 'react';
import AddUser from './Components/AddUser';
import DisplayUserList from './Components/DisplayUserList';

const App = () => {
  const [users, setUsers] = useState([]);

  // load from localStorage
  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem('users')) || [];
    setUsers(savedUsers);
  }, []);

  // save to localStorage whenever users change
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  const handleAddUser = (newUser) => {
    setUsers(prev => [...prev, newUser]);
  };

  return (
    <div>
      <h1>Employee Management</h1>
      <AddUser onAddUser={handleAddUser} />
      <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '20px' }}>
        <h1>First Name</h1>
        <h1>Last Name</h1>
        <h1>Email</h1>
        <h1>Department</h1>
      </div>
      <DisplayUserList users={users} />
    </div>
  );
};

export default App;
