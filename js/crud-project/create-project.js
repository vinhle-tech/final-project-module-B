import { getProject } from "./getProject.js";

async function postProject(project) {
  const currentCategories = await getProject();
  const projectExisted = currentCategories.some((cate) => {
    return cate.projectName.trim().toLowerCase() === project.projectName.trim().toLowerCase();
  });

  if (projectExisted) {
    alert("Trùng tên project vui lòng nhập lại tên");
    return null;
  }

  const token = localStorage.getItem("accessToken");

  const res = await fetch("http://localhost:3000/categories", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(project),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Thêm project không thành công");
  }

  return data;
}

export async function addProject() {
  const projectName = document.getElementById("project-name").value.trim();
  const projectDesc = document.getElementById("project-desc").value.trim();
  const user = JSON.parse(localStorage.getItem("user"));

  if (!projectName) {
    alert("Vui lòng nhập tên project");
    return;
  }

  if (!user || !user.id) {
    alert("Bạn cần đăng nhập trước");
    return;
  }

  const project = {
    projectName: projectName,
    projectDesc: projectDesc,
    userId: user.id,
  };

  try {
    const newProject = await postProject(project);
    if (newProject) {
      alert("Thêm project thành công");
      localStorage.setItem("activeProjectId", newProject.id);
      location.reload();
    }
  } catch (error) {
    console.error(error);
    alert(error.message || "Thêm project thất bại");
  }
}

