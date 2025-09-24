import React from 'react';

const DisplayUserList = ({ users }) => {
  if (!users || users.length === 0) return <p>No users yet.</p>;

  return (
    <div>
      
      <ul>
        {users.map(user => (
          <li
            key={user.id}
            style={{ display: 'flex', justifyContent: 'space-around', marginTop: '10px' }}
          >
            <h4>{user.firstName}</h4>
            <h4>{user.lastName}</h4>
            <h4>{user.email}</h4>
            <h4>{user.department}</h4>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DisplayUserList;
