import React, { useState } from "react";

const ItemForm = ({items, setItems}) => {
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  
  const submitHandler = (e) => {
    e.preventDefault();
    console.log(task, description, date, time);
    const newItem = {
      id: Date.now(),
      task,
      description,
      date,
      time
    };
    setItems((prev) => [...prev, newItem]);
    setTask("");
    setDescription("");
    setDate("");
    setTime("");
  };

  return (
    <div>
      <form onSubmit={submitHandler}>
        <label>
          Task:
          <input
            type="text"
            placeholder="Task for the today"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
        </label>
        <label>
          Description:
          <input
            type="text"
            size={26}
            placeholder="Elaborate your task"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <label>
          Date:
          <input
            type="date"
            placeholder="Date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label>
          Time:
          <input
            type="time"
            placeholder="Time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </label>
        <button type="submit">Done</button>
      </form>
    </div>
  );
};

export default ItemForm;
