"use client";

import { deleteTask, updateTask } from "../actions/taskActions";

export default function TaskList({ tasks }) {
  return (
    <div className="mt-6 space-y-3">
      {tasks.map((task) => (
        <div key={task.id} className="flex gap-3 items-center">
          {/* UPDATE FORM */}
          <form action={updateTask}>
            <input type="hidden" name="id" value={task.id} />

            <input
              name="title"
              defaultValue={task.title}
              className="border p-1"
            />

            <button className="bg-green-500 text-white px-2 ml-2">
              Update
            </button>
          </form>

          {/* DELETE BUTTON */}
          <form action={deleteTask.bind(null, task.id)}>
            <button className="bg-red-500 text-white px-2">Delete</button>
          </form>
        </div>
      ))}
    </div>
  );
}
