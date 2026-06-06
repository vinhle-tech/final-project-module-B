import { getProject } from "./getProject.js";

export async function renderProject() {
  const dataStorage = await getProject();
  var contentHTML = "";
  if (dataStorage && Array.isArray(dataStorage)) {
    dataStorage.forEach((project) => {
      contentHTML += /*html*/ `
    <div
       project-id="${project.id}"
      class="project-item flex items-center justify-between px-sm py-[6px] rounded-lg hover:bg-on-surface/[0.08]"
    >
      <a
        project-id="${project.id}"
        class="project-item-link flex items-center gap-sm flex-1 text-on-surface-variant"
        href="./projects.html"
      >
        <span class="material-symbols-outlined">folder</span>
        <span class="font-body-md text-body-md">
          ${project.projectName}
        </span>
      </a>

      <button
        project-id="${project.id}"
        class="delete-project material-symbols-outlined text-sm text-red-500 hover:bg-red-500/10 rounded p-1"
      >
        close
      </button>
    </div>
  `;
    });
  }

  return contentHTML;
}

