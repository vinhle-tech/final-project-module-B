import { urlTask } from "./getTasks.js";

export function deleteTask() {
  // Use event delegation on document for dynamic elements
  document.addEventListener("click", async (e) => {
    const deleteBtn = e.target.closest(".delete-task-btn");
    if (!deleteBtn) return;

    const isDelete = confirm("Bạn có thực sự muốn xóa công việc này không?");

    if (isDelete) {
      const taskId = Number(deleteBtn.value || deleteBtn.getAttribute("value"));

      try {
        await fetch(`${urlTask}/${taskId}`, { method: "DELETE" });
        location.reload();
      } catch (err) {
        console.error("Error deleting task:", err);
        alert("Có lỗi xảy ra khi xóa công việc");
      }
    }
  });
}
