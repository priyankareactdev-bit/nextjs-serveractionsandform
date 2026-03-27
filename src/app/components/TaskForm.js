"use client";

import { createTask } from "../actions/taskActions";

export default function TaskForm() {
  return (
    <form action={createTask} className="flex gap-2">
      <input
        type="text"
        name="title"
        placeholder="Enter task"
        className="border p-2"
      />

      <button className="bg-blue-500 text-white px-4">Add Task</button>
    </form>
  );
}
