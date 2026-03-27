import { createTask, deleteTask, getTasks } from "@/app/actions/taskActions";

export default async function Home() {
  const tasks = await getTasks();

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Tasks CRUD (Server Actions)</h1>

      {/* CREATE FORM */}

      <form action={createTask} className="mt-5">
        <input
          type="text"
          name="title"
          placeholder="Enter task"
          className="border p-2"
        />

        <button className="bg-blue-500 text-white px-4 py-2 ml-2">
          Add Task
        </button>
      </form>

      {/* TASK LIST */}

      <ul className="mt-6 space-y-2">
        {tasks.map((task) => (
          <li key={task.id} className="flex gap-4">
            {task.title}

            <form action={deleteTask.bind(null, task.id)}>
              <button className="text-red-500">Delete</button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
