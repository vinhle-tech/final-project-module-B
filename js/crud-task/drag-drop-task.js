export function dragDropTask() {
  const tasks = document.querySelectorAll(".task-item");

  const columns = document.querySelectorAll(
    "#todo-tasks, #progress-tasks, #done-tasks",
  );

  tasks.forEach((task) => {
    task.addEventListener("dragstart", (e) => {
      e.stopPropagation();
      task.classList.add("dragging");

      e.dataTransfer.setData("taskId", task.getAttribute("task-id"));
    });

    task.addEventListener("dragend", () => {
      task.classList.remove("dragging");
    });
  });

  columns.forEach((column) => {
    column.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    column.addEventListener("drop", async (e) => {
      e.preventDefault();
      e.stopPropagation();

      try {
        const taskId = e.dataTransfer.getData("taskId");

        const newStatus = column
          .closest(".kanban-column")
          .getAttribute("status-col");

        const dragging = document.querySelector(".dragging");

        if (!dragging || !taskId) return;

        column.appendChild(dragging);

        const res = await fetch(`http://localhost:3000/tasks/${taskId}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        });

        if (!res.ok) {
          throw new Error("Update task failed");
        }
      } catch (error) {
        console.error(error);
      }
    });
  });
}
