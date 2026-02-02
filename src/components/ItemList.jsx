import React, {useState} from "react";

const ItemList = ({ items, setItems }) => {
    const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({
    task: "",
    description: "",
    date: "",
    time: "",
  });
    const handleDelete=(id)=>{
        setItems((prev)=> prev.filter((i)=> i.id!==id))
    }
    
const handleEdit = (item) => {
    setEditId(item.id);
    setEditData({
      task: item.task,
      description: item.description,
      date: item.date,
      time: item.time,
    });
  };
  // UPDATE INPUTS
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // SAVE EDIT
  const handleSave = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...editData } : item
      )
    );
    setEditId(null);
  };  


  return (
    <>
      <div className="item-card">
        {items.map((item) => {
          return (
             <ul key={item.id}>
          {editId === item.id ? (
            <>
              <input
                name="task"
                value={editData.task}
                onChange={handleChange}
              />
              <input
                name="description"
                value={editData.description}
                onChange={handleChange}
              />
              <input
                type="date"
                name="date"
                value={editData.date}
                onChange={handleChange}
              />
              <input
                type="time"
                name="time"
                value={editData.time}
                onChange={handleChange}
              />

              <button onClick={() => handleSave(item.id)}>
                Save
              </button>
              <button onClick={() => setEditId(null)}>
                Cancel
              </button>
            </>
          ) : (
            <>
              <li>{item.task}</li>
              <li>{item.description}</li>
              <li>{item.date}</li>
              <li>{item.time}</li>

              <button onClick={() => handleDelete(item.id)}>
                Delete
              </button>
              <button onClick={() => handleEdit(item)}>
                Edit
              </button>
            </>
          )}
        </ul>
          );
        })}
      </div>
    </>
  );
};

export default ItemList;
