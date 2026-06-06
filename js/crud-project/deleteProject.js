export function deleteProject() {
  const url = "http://localhost:3000/categories";
  document.addEventListener("click", async (e) => {
    const deleteBtn = e.target.closest(".delete-project");

    if (!deleteBtn) return;

    const isDelete = confirm("Ban co thuc su muon xoa project nay khong?");

    if (isDelete) {
      const projectId = deleteBtn.getAttribute("project-id");

      await fetch(`${url}/${projectId}`, { method: "DELETE" });

      location.reload();
    }
  });
}
