import { renderProject } from "./crud-project/render-project.js";
import { openBoard, closeBoard } from "./handleEvent/handle.js";
import { addProject } from "./crud-project/create-project.js";
import { logoutHandle } from "./auth/logoutHandel.js";

// * Render all project
const contentHTMLProject = await renderProject();
const projectTitle = document.getElementById("project-title");
projectTitle.innerHTML = contentHTMLProject;
// *Dong mo board
const newProjectBoard = document.getElementById("modal-backdrop");
const btnNewProject = document.getElementById("btn-new-project");
const btnCancelProjectBoard = document.getElementById("cancel-project-board");
const closeProjectBoard = document.getElementById("close-project-board");

openBoard(btnNewProject, newProjectBoard);
closeBoard(btnCancelProjectBoard, newProjectBoard);
closeBoard(closeProjectBoard, newProjectBoard);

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

// * Xu li logout
logoutHandle();
