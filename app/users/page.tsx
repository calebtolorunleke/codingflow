import React from "react";

const page = async () => {
  const response = await fetch("https://Jsonplaceholder.typicode.com/users");
  const Users = await response.json();
  return (
    <div>
      user's page
      <h1>Users' list</h1>
      {Users.map((user: { id: number; name: string }) => (
        <ul>
          <li key={user.id}>{user.name}</li>
        </ul>
      ))}
    </div>
  );
};

export default page;
