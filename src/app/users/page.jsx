'use client';
import { useEffect, useState } from 'react';
import { getUsers, createUser, deleteUser } from '@/lib/api';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');

  const load = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    load();
  }, []);

  const addUser = async () => {
    await createUser({ name, email: `${name}@mail.com`, age: 20 });
    setName('');
    load();
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Users CRUD</h2>

      <input value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={addUser}>Add</button>

      {users.map((u) => (
        <div key={u._id}>
          {u.name}
          <button onClick={() => { deleteUser(u._id); load(); }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
