import { urlTask } from "./getTasks.js";
export function renderTasks() {
  document.addEventListener("click", async (e) => {
    const project = e.target.closest(".project-item");

    if (!project) return;

    const projectId = Number(project.getAttribute("project-id"));

    await renderTasksByProject(projectId);
  });
}

export async function renderTasksByProject(projectId) {
  try {
    const projectRes = await fetch(
      `http://localhost:3000/categories/${projectId}`,
    );
    if (projectRes.ok) {
      const projectData = await projectRes.json();
      document.getElementById("name-path-project").innerText =
        projectData.projectName;
      document.getElementById("name-title-project").innerHTML =
        `<span class="text-4xl">📖</span> ${projectData.projectName}`;
      const descEl = document.getElementById("project-desc2");
      if (descEl) {
        descEl.innerText = projectData.projectDesc || "";
      }
    }

    const res = await fetch(`${urlTask}?categoryId=${projectId}`);

    if (!res.ok) {
      throw new Error("Không thể tải danh sách task");
    }

    const tasks = await res.json();

    const todoCol = document.getElementById("todo-tasks");
    const progressCol = document.getElementById("progress-tasks");
    const doneCol = document.getElementById("done-tasks");

    let todoHTML = "";
    let progressHTML = "";
    let doneHTML = "";

    let todoCount = 0;
    let progressCount = 0;
    let doneCount = 0;

    tasks.forEach((task) => {
      const html = taskTemplate(task);

      switch (task.status) {
        case "todo":
          todoHTML += html;
          todoCount++;
          break;

        case "progress":
          progressHTML += html;
          progressCount++;
          break;

        case "done":
          doneHTML += /*html*/ `
    <div
      draggable="true"
      task-id="${task.id}"
      status="${task.status}"
      class="task-item bg-white border border-outline-variant p-md rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
    >
      <div class="flex items-start justify-between mb-xs">
      
        <h3
          class="font-label-md text-primary group-hover:text-primary/70 flex justify-start items-center gap-2"
        > 
          ${task.taskName} <span class="material-symbols-outlined text-green-500">
  task_alt
</span>
        </h3>

        <div class="flex items-center gap-1 relative">
  <!-- Delete button -->
  <button
    type="button"
    value="${task.id}"
    class="delete-task-btn text-red-500 hover:text-red-700 transition-colors"
    title="Delete Task"
  >
    <span class="material-symbols-outlined text-[18px]">
      delete
    </span>
  </button>

  <!-- More button -->
  <button
    type="button"
    class="more-btn text-gray-500 hover:text-gray-700 transition-colors"
  >
    <span class="material-symbols-outlined text-[18px]">
      more_vert
    </span>
  </button>

  <!-- Dropdown -->
  <div
   task-id="${task.id}"
    class="dropdown-menu hidden absolute top-6 right-0 bg-white border border-outline rounded-md shadow-md min-w-[100px] z-10"
  >
    <button
      type="button"
      class="edit-task-btn w-full px-3 py-2 text-left hover:bg-gray-100 text-sm"
    >
      Edit
    </button>
  </div>
</div>
      </div>

      <p
        class="text-on-surface-variant text-[13px] line-clamp-2 mb-md leading-relaxed"
      >
        ${task.taskDesc}
      </p>

      <div class="flex items-center justify-between mt-auto">
        <div
          class="flex items-center gap-xs text-on-surface-variant/60"
        >
          <span class="material-symbols-outlined text-[14px]">
            calendar_today
          </span>

          <span class="text-[11px] font-medium">
            ${task.dueDate}
          </span>

          <span class="text-[11px] font-medium">
            ${task.dueTime}
          </span>
        </div>

        <span
          class="text-[10px] font-bold text-on-tertiary-fixed-variant uppercase tracking-tighter opacity-60"
        >
          ${task.taskPriority}
        </span>
      </div>
    </div>
  `;
          doneCount++;
          break;
      }
    });

    todoCol.innerHTML = todoHTML;
    progressCol.innerHTML = progressHTML;

    if (!doneHTML) {
      doneCol.innerHTML = `
        <div class="border border-dashed border-outline-variant/30 rounded-lg p-xl flex flex-col items-center justify-center opacity-30 select-none">
          <span class="material-symbols-outlined text-[40px] mb-xs">task_alt</span>
          <p class="text-[12px] font-medium">No completed tasks</p>
        </div>
      `;
    } else {
      doneCol.innerHTML = doneHTML;
    }

    // Update counts
    document.getElementById("todo-count").innerText = todoCount;
    document.getElementById("progress-count").innerText = progressCount;
    document.getElementById("done-count").innerText = doneCount;
  } catch (error) {
    console.error(error);
  }
}

function taskTemplate(task) {
  return /*html*/ `
    <div
      draggable="true"
      task-id="${task.id}"
      status="${task.status}"
      class="task-item bg-white border border-outline-variant p-md rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
    >
      <div class="flex items-start justify-between mb-xs">
      
        <h3
          class="font-label-md text-primary group-hover:text-primary/70 flex justify-start items-center"
        > 
          ${task.taskName}
        </h3>

        <div class="flex items-center gap-1 relative">
  <!-- Delete button -->
  <button
    type="button"
    value="${task.id}"
    class="delete-task-btn text-red-500 hover:text-red-700 transition-colors"
    title="Delete Task"
  >
    <span class="material-symbols-outlined text-[18px]">
      delete
    </span>
  </button>

  <!-- More button -->
  <button
    type="button"
    class="more-btn text-gray-500 hover:text-gray-700 transition-colors"
  >
    <span class="material-symbols-outlined text-[18px]">
      more_vert
    </span>
  </button>

  <!-- Dropdown -->
  <div
   task-id="${task.id}"
    class="dropdown-menu hidden absolute top-6 right-0 bg-white border border-outline rounded-md shadow-md min-w-[100px] z-10"
  >
    <button
      type="button"
      class="edit-task-btn w-full px-3 py-2 text-left hover:bg-gray-100 text-sm"
    >
      Edit
    </button>
  </div>
</div>
      </div>

      <p
        class="text-on-surface-variant text-[13px] line-clamp-2 mb-md leading-relaxed"
      >
        ${task.taskDesc}
      </p>

      <div class="flex items-center justify-between mt-auto">
        <div
          class="flex items-center gap-xs text-on-surface-variant/60"
        >
          <span class="material-symbols-outlined text-[14px]">
            calendar_today
          </span>

          <span class="text-[11px] font-medium">
            ${task.dueDate}
          </span>

          <span class="text-[11px] font-medium">
            ${task.dueTime}
          </span>
        </div>

        <span
          class="text-[10px] font-bold text-on-tertiary-fixed-variant uppercase tracking-tighter opacity-60"
        >
          ${task.taskPriority}
        </span>
      </div>
    </div>
  `;
}
