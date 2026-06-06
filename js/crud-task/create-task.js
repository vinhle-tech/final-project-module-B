import { urlTask } from "./getTasks.js";
import { renderTasksByProject } from "./render-task.js";

async function postTask(task) {
  const token = localStorage.getItem("accessToken");

  const res = await fetch(urlTask, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(task),
  });

  const data = await res.json();
  const message =
    typeof data === "string"
      ? data
      : data.message || "Thêm task không thành công";

  if (!res.ok) {
    throw new Error(message);
  }

  return data;
}

let status = "";
function getStatusTask() {
  const btnNewTask = document.querySelectorAll(".new-task-btn");

  btnNewTask.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      status = e.currentTarget.getAttribute("status-col");
    });
  });
}

export function addTask() {
  getStatusTask();

  const formCreateTask = document.getElementById("form-new-task");

  formCreateTask.addEventListener("submit", async (e) => {
    e.preventDefault();

    const activeProject = document.querySelector(".project-item.active");

    if (!activeProject) {
      alert("Vui lòng chọn project trước khi thêm task");
      return;
    }

    const taskName = document.getElementById("task-name").value.trim();
    const taskDesc = document.getElementById("task-desc").value.trim();
    const taskPriority = document.getElementById("priority").value;
    const dueDateValue = document.getElementById("due-date").value;

    if (!taskName) {
      alert("Vui lòng nhập tên task");
      return;
    }

    if (!taskDesc) {
      alert("Vui lòng nhập mô tả task");
      return;
    }

    if (!taskPriority) {
      alert("Vui lòng chọn độ ưu tiên");
      return;
    }

    if (!dueDateValue) {
      alert("Vui lòng chọn hạn hoàn thành");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));
    const projectId = activeProject.getAttribute("project-id");
    const [date, time] = dueDateValue.split("T");

    const task = {
      taskName,
      taskDesc,
      taskPriority,
      dueDate: date,
      dueTime: time,
      status: status || "todo",
      userId: user.id,
      categoryId: Number(projectId),
    };

    try {
      await postTask(task);

      alert("Thêm task thành công");
      formCreateTask.reset();
      
      // Close the modal board
      document.getElementById("add-task-board").classList.add("hidden");
      
      // Re-render tasks for current active project
      await renderTasksByProject(Number(projectId));
    } catch (error) {
      console.error(error);
      alert(error.message || "Có lỗi xảy ra khi thêm task");
    }
  });
}

