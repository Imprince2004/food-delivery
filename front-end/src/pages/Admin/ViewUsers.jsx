import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

export default function ViewUsers() {
  const [users, setUsers] = useState([]);
  const { token } = useAuth();

  useEffect(() => {
    fetch("http://localhost:5000/admin/users", {
      headers: { "Authorization": `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setUsers(data));
  }, []);

  return (
    <div className="view-users">
      <h2>Registered Users</h2>
      <div className="food-list-table glass">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td><span className={`role-badge ${u.role}`}>{u.role}</span></td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
