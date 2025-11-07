import React, { useEffect, useState } from "react";
import { partnerService } from '../../services/restaurantPartnerService';
import "./CategoryManager.css";

const CategoryManager = () => {
  const [cats, setCats] = useState([]);
  const [val, setVal] = useState("");

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const c = await restaurantPartnerService.fetchCategories();
    setCats(Array.isArray(c) ? c : []);
  };

  const add = async () => {
    if (!val.trim()) return;
    await restaurantPartnerService.addCategory(val.trim());
    setVal("");
    load();
  };

  const remove = async (name) => {
    if (!window.confirm(`Delete category "${name}"?`)) return;
    await restaurantPartnerService.deleteCategory(name);
    load();
  };

  return (
    <div className="cm">
      <h3>Category Manager</h3>
      <div className="cm-add">
        <input placeholder="New category" value={val} onChange={e=>setVal(e.target.value)} />
        <button onClick={add} className="btn">Add</button>
      </div>
      <ul className="cm-list">
        {cats.map(c => (
          <li key={c}>
            <span>{c}</span>
            <button onClick={()=>remove(c)} className="danger">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryManager;
