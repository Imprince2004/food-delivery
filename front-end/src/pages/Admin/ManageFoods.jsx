import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

export default function ManageFoods() {
  const [foods, setFoods] = useState([]);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({ name: "", price: "", image: "", category: "" });
  const { token } = useAuth();

  useEffect(() => { loadFoods(); }, []);

  const loadFoods = async () => {
    const res = await fetch("http://localhost:5000/foods");
    const data = await res.json();
    setFoods(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editing ? `http://localhost:5000/foods/${editing._id}` : "http://localhost:5000/foods";
    const method = editing ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { 
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(formData)
    });

    if (res.ok) {
      setEditing(null);
      setFormData({ name: "", price: "", image: "", category: "" });
      loadFoods();
    }
  };

  const deleteFood = async (id) => {
    if (window.confirm("Delete this food?")) {
      await fetch(`http://localhost:5000/foods/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      loadFoods();
    }
  };

  return (
    <div className="manage-foods">
      <h2>Manage Foods</h2>
      
      <form className="admin-form glass" onSubmit={handleSubmit}>
        <h3>{editing ? "Edit Food" : "Add New Food"}</h3>
        <div className="admin-form-row">
          <input 
            placeholder="Name" 
            value={formData.name} 
            onChange={e => setFormData({...formData, name: e.target.value})} 
            required 
          />
          <input 
            placeholder="Price" 
            type="number" 
            value={formData.price} 
            onChange={e => setFormData({...formData, price: e.target.value})} 
            required 
          />
        </div>
        <div className="admin-form-row">
          <input 
            placeholder="Image URL" 
            value={formData.image} 
            onChange={e => setFormData({...formData, image: e.target.value})} 
            required 
          />
          <input 
            placeholder="Category" 
            value={formData.category} 
            onChange={e => setFormData({...formData, category: e.target.value})} 
          />
        </div>
        <div className="admin-form-actions">
          <button type="submit">{editing ? "Update Food" : "Save Food"}</button>
          {editing && <button type="button" onClick={() => setEditing(null)}>Cancel</button>}
        </div>
      </form>

      <div className="food-list-table glass">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {foods.map(food => (
              <tr key={food._id}>
                <td><img src={food.image} alt="" style={{width: '40px', borderRadius: '4px'}} /></td>
                <td>{food.name}</td>
                <td>₹{food.price}</td>
                <td>{food.category}</td>
                <td>
                  <button onClick={() => {setEditing(food); setFormData(food)}}>✏️</button>
                  <button className="delete-btn" onClick={() => deleteFood(food._id)}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
