import { closeBoard, openBoard } from "../handleEvent/handle.js";
import { urlTask } from "./getTasks.js";

export function updateTask() {
  let taskId;

  const updateTaskBoard = document.getElementById("update-task-board");

  document.addEventListener("click", async (e) => {
    const moreBtn = e.target.closest(".more-btn");
    const editBtn = e.target.closest(".edit-task-btn");

    if (!moreBtn && !editBtn) {
      document.querySelectorAll(".dropdown-menu").forEach((menu) => {
        menu.classList.add("hidden");
      });
    }

    if (moreBtn) {
      e.stopPropagation();
      document.querySelectorAll(".dropdown-menu").forEach((menu) => {
        menu.classList.add("hidden");
      });

      const dropdown = moreBtn.parentElement.querySelector(".dropdown-menu");
      if (dropdown) {
        dropdown.classList.remove("hidden");
      }
    }

    if (editBtn) {
      e.stopPropagation();
      const dropdown = editBtn.closest(".dropdown-menu");
      if (dropdown) {
        const idAttr = dropdown.getAttribute("task-id");
        taskId = Number(idAttr);

        const url = `${urlTask}/${taskId}`;
        try {
          const res = await fetch(url);
          if (res.ok) {
            const task = await res.json();

            document.getElementById("task-name-update").value =
              task.taskName || "";
            document.getElementById("task-desc-update").value =
              task.taskDesc || "";
            document.getElementById("priority-update").value =
              task.taskPriority || "medium";

            if (task.dueDate) {
              const time = task.dueTime || "00:00";
              document.getElementById("due-date-update").value =
                `${task.dueDate}T${time}`;
            } else {
              document.getElementById("due-date-update").value = "";
            }

            updateTaskBoard.classList.remove("hidden");

            document.querySelectorAll(".dropdown-menu").forEach((menu) => {
              menu.classList.add("hidden");
            });
          } else {
            console.error("Failed to fetch task details:", res.statusText);
          }
        } catch (err) {
          console.error("Error fetching task details for update:", err);
        }
      }
    }
  });

  const close = document.getElementById("close-update-board");
  const cancel = document.getElementById("cancel-update");

  closeBoard(close, updateTaskBoard);
  closeBoard(cancel, updateTaskBoard);

  const formUpdate = document.getElementById("form-update-task");

  formUpdate.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!taskId) {
      alert("Không tìm thấy ID công việc");
      return;
    }

    try {
      const taskName = document.getElementById("task-name-update").value.trim();
      const taskDesc = document.getElementById("task-desc-update").value.trim();
      const taskPriority = document.getElementById("priority-update").value;
      const dueDate = document.getElementById("due-date-update").value;

      if (!taskName) {
        alert("Vui lòng nhập tên công việc");
        return;
      }

      let date = "";
      let time = "";
      if (dueDate) {
        [date, time] = dueDate.split("T");
      }

      const infoUpdate = {
        taskName,
        taskDesc,
        taskPriority,
        dueDate: date,
        dueTime: time,
      };

      const url = `${urlTask}/${taskId}`;

      const res = await fetch(url, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(infoUpdate),
      });

      if (!res.ok) {
        alert("Cập nhật thất bại");
        return;
      }

      location.reload();
    } catch (err) {
      console.error(err);
      alert("Có lỗi xảy ra");
    }
  });
}
