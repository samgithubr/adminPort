const BASE_URL = 'http://localhost:5000';

export const getUsers = () =>
  fetch(`${BASE_URL}/users`).then(res => res.json());

export const createUser = (data) =>
  fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

export const deleteUser = (id) =>
  fetch(`${BASE_URL}/users/${id}`, { method: 'DELETE' });
