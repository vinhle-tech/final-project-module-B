import { closeBoard, openBoard } from "./handleEvent/handle.js";
import { addProject } from "./crud-project/create-project.js";
import { renderProject } from "./crud-project/render-project.js";
import { deleteProject } from "./crud-project/deleteProject.js";
import { updateProject } from "./crud-project/updateProject.js";
import { addTask } from "./crud-task/create-task.js";
import { renderTasksByProject } from "./crud-task/render-task.js";
import { deleteTask } from "./crud-task/delete-task.js";
import { updateTask } from "./crud-task/updateTask.js";
import { dragDropTask } from "./crud-task/drag-drop-task.js";
import { initSearchTask } from "./crud-task/search-task.js";
import { logoutHandle } from "./auth/logoutHandel.js";
console.log("app start");
// * Authentication check and redirect if not logged in
const token = localStorage.getItem("accessToken");
const user = localStorage.getItem("user");
if (!token || !user) {
  alert("Vui lòng đăng nhập để tiếp tục!");
  window.location.href = "../index.html";
}

// * Render all projects in sidebar
const contentHTMLProject = await renderProject();
const projectTitle = document.getElementById("project-title");
projectTitle.innerHTML = contentHTMLProject;

// * 3. Setup Project selection on page load
const projectItems = projectTitle.querySelectorAll(".project-item");
let activeProject = null;
const savedActiveId = localStorage.getItem("activeProjectId");

if (savedActiveId) {
  activeProject = projectTitle.querySelector(
    `.project-item[project-id="${savedActiveId}"]`,
  );
}

if (!activeProject && projectItems.length > 0) {
  activeProject = projectItems[0];
}

if (activeProject) {
  projectItems.forEach((pro) => pro.classList.remove("active"));
  activeProject.classList.add("active");
  const activeId = activeProject.getAttribute("project-id");
  localStorage.setItem("activeProjectId", activeId);
  await renderTasksByProject(Number(activeId));
  dragDropTask();
  initSearchTask();
} else {
  localStorage.removeItem("activeProjectId");
  document.getElementById("name-path-project").innerText = "No Project";
  document.getElementById("name-title-project").innerHTML = "No Project";
  const descEl = document.getElementById("project-desc2");
  if (descEl) descEl.innerText = "";

  document.getElementById("todo-count").innerText = 0;
  document.getElementById("progress-count").innerText = 0;
  document.getElementById("done-count").innerText = 0;

  initSearchTask();
}

// * Xu li an chon project item
projectItems.forEach((item) => {
  item.addEventListener("click", async (e) => {
    e.preventDefault();

    if (e.target.closest(".delete-project")) {
      return;
    }

    projectItems.forEach((pro) => pro.classList.remove("active"));
    item.classList.add("active");

    const projectId = item.getAttribute("project-id");
    localStorage.setItem("activeProjectId", projectId);
    await renderTasksByProject(Number(projectId));
    dragDropTask();
  });
});

// * Xu li dong mo board
const newTaskBtn = document.querySelectorAll(".new-task-btn");
const addTaskBoard = document.getElementById("add-task-board");
const cancelAddTaskBoard = document.getElementById("cancel");
const closeAddTaskBoard = document.getElementById("close");
const addProjectBoard = document.getElementById("modal-backdrop");
const btnNewProject = document.getElementById("btn-new-project");
const btnCancelProjectBoard = document.getElementById("cancel-project-board");
const closeProjectBoard = document.getElementById("close-project-board");
const btnCancelProjectBoardUpdate = document.getElementById(
  "cancel-project-board-update",
);
const closeProjectBoardUpdate = document.getElementById(
  "close-project-board-update",
);
const updateBoardProject = document.getElementById("modal-backdrop-update");

newTaskBtn.forEach(function (btn) {
  openBoard(btn, addTaskBoard);
});
closeBoard(cancelAddTaskBoard, addTaskBoard);
closeBoard(closeAddTaskBoard, addTaskBoard);
openBoard(btnNewProject, addProjectBoard);
closeBoard(btnCancelProjectBoard, addProjectBoard);
closeBoard(closeProjectBoard, addProjectBoard);
closeBoard(closeProjectBoardUpdate, updateBoardProject);
closeBoard(btnCancelProjectBoardUpdate, updateBoardProject);

//* Xu li them mot project moi
const formCreateProject = document.getElementById("project-form");

formCreateProject.addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    await addProject();
  } catch (error) {
    console.error(error);
    alert(error.message);
  }
});

//* Xu li xoa project
deleteProject();

// * Xu li sua project
updateProject();

//* Xu li them task
addTask();

// * Xu li xoa task
deleteTask();

// *Xu li update task
updateTask();

// * Xu li logout
logoutHandle();
