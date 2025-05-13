import React, { use, useState } from 'react';

const Users = ({userPromise})  => {
  const initialUsers =use(userPromise);
  console.log(initialUsers);
  const [users,setUsers] =useState(initialUsers);

  const handelSubmit =(e) =>{
    e.preventDefault();
     const name = e.target.name.value;
     const email = e.target.email.value;
     const users = {name,email};
     console.log(users);

     fetch('http://localhost:3000/users',{
      method : 'Post',
      headers:{
        'content-type': 'application/json'
      },
      body: JSON.stringify(users)
     })
     .then(res =>res.json())
     .then(data =>{
      const newUsers = [...users, data];
      setUsers(newUsers);
      e.target.reset();
      console.log('data after post',data)
     })
  }

  return ( 
    <div>
      <form onSubmit={handelSubmit}>
        <input type="text" name="name" id="" /><br />
        <input type="email" name="email" id="" /><br />
        <input type="submit" value='add user' name="" id="" /> 
      </form>
      {
        users.map(user => <p key={user.id}> {user.name} : {user.email}</p>)
      }
    </div>
  );
};

export default Users;