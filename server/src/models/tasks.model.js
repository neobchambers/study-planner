let tasks = [
  {
    id: 1,
    title: "Complete JavaScript homework",
    subject: "Programming",
    description: "Finish array exercises",
    dueDate: "2026-12-29",
    priority: "High",
    status: "Pending"
  },
  {
    id: 2,
    title: "Prepare for English test",
    subject: "English",
    description: "Study vocabulary",
    dueDate: "2026-12-30",
    priority: "Medium",
    status: "In Progress"
  },
  {
    id: 3,
    title: "Read mathematics chapter",
    subject: "Mathematics",
    description: "Read chapter five",
    dueDate: "2027-01-02",
    priority: "Low",
    status: "Completed"
  }
];

let nextId = 4;

export function getAllTasks(filters = {}) {
  let result = [...tasks];

  if (filters.search) {
    const search = filters.search.toLowerCase();

    result = result.filter(task =>
      task.title.toLowerCase().includes(search) ||
      task.subject.toLowerCase().includes(search)
    );
  }

  if (filters.status) {
    result = result.filter(
      task => task.status === filters.status
    );
  }

  if (filters.priority) {
    result = result.filter(
      task => task.priority === filters.priority
    );
  }

  return result;
}

export function getTaskById(id) {
  return tasks.find(task => task.id === Number(id));
}

export function createTask(data) {
  const newTask = {
    id: nextId++,
    ...data
  };

  tasks.push(newTask);

  return newTask;
}

export function updateTask(id, data) {
  const index = tasks.findIndex(
    task => task.id === Number(id)
  );

  if (index === -1) {
    return null;
  }

  tasks[index] = {
    ...tasks[index],
    ...data,
    id: Number(id)
  };

  return tasks[index];
}

export function deleteTask(id) {
  const index = tasks.findIndex(
    task => task.id === Number(id)
  );

  if (index === -1) {
    return false;
  }

  tasks.splice(index, 1);

  return true;
}