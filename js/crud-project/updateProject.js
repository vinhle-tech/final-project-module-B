let url = "";

export function updateProject() {
  // Use event delegation on document contextmenu for project items
  document.addEventListener("contextmenu", async (e) => {
    const projectItem = e.target.closest(".project-item");
    if (!projectItem) return;

    e.preventDefault();

    const projectId = projectItem.getAttribute("project-id");
    url = `http://localhost:3000/categories/${projectId}`;

    try {
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        document.getElementById("project-name-update").value = data.projectName;
        document.getElementById("project-desc-update").value = data.projectDesc || "";
        document.getElementById("modal-backdrop-update").classList.remove("hidden");
      }
    } catch (err) {
      console.error("Error fetching project details:", err);
    }
  });

  const formUpdate = document.getElementById("project-form-update");

  formUpdate.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!url) return;

    const projectName = document.getElementById("project-name-update").value.trim();
    const projectDesc = document.getElementById("project-desc-update").value.trim();

    if (!projectName) {
      alert("Vui lòng nhập tên project");
      return;
    }

    try {
      const res = await fetch(url, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectName,
          projectDesc,
        }),
      });

      if (res.ok) {
        alert("Cập nhật project thành công");
        location.reload();
      } else {
        alert("Cập nhật project thất bại");
      }
    } catch (error) {
      console.error(error);
      alert("Đã xảy ra lỗi khi cập nhật project");
    }
  });
}
