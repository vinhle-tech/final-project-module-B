const BASE_URL = "http://localhost:3000";

export function initSearchTask() {
  const searchInput = document.getElementById("search-task-input");
  const searchDropdown = document.getElementById("search-dropdown");

  if (!searchInput || !searchDropdown) return;

  let debounceTimer = null;

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim();

    clearTimeout(debounceTimer);

    if (!query) {
      hideDropdown(searchDropdown);
      return;
    }

    // Debounce 300ms để tránh gọi API liên tục
    debounceTimer = setTimeout(() => {
      performSearch(query, searchDropdown);
    }, 300);
  });

  // Đóng dropdown khi click ra ngoài
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#search-wrapper")) {
      hideDropdown(searchDropdown);
    }
  });

  // Đóng dropdown khi nhấn Escape
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      hideDropdown(searchDropdown);
      searchInput.blur();
    }
  });
}

async function performSearch(query, dropdown) {
  try {
    showLoading(dropdown);

    // Lấy user đang đăng nhập
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.id) {
      hideDropdown(dropdown);
      return;
    }
    const userId = user.id;

    // Lấy tasks và categories của user đang đăng nhập song song
    const [tasksRes, categoriesRes] = await Promise.all([
      fetch(`${BASE_URL}/tasks?userId=${userId}`),
      fetch(`${BASE_URL}/categories?userId=${userId}`),
    ]);

    const [tasks, categories] = await Promise.all([
      tasksRes.json(),
      categoriesRes.json(),
    ]);

    // Tạo map categoryId -> projectName để tra nhanh
    const categoryMap = {};
    categories.forEach((cat) => {
      categoryMap[cat.id] = cat.projectName || cat.name || "Unknown Project";
    });

    // Lọc tasks theo query (không phân biệt hoa thường)
    const lowerQuery = query.toLowerCase();
    const matched = tasks.filter(
      (task) =>
        task.taskName && task.taskName.toLowerCase().includes(lowerQuery),
    );

    renderDropdown(matched, categoryMap, dropdown, query);
  } catch (error) {
    console.error("Search error:", error);
    showError(dropdown);
  }
}

function renderDropdown(tasks, categoryMap, dropdown, query) {
  if (tasks.length === 0) {
    dropdown.innerHTML = `
      <div class="px-4 py-6 flex flex-col items-center gap-2 text-center">
        <span class="material-symbols-outlined text-3xl text-on-surface-variant/30">search_off</span>
        <p class="text-sm text-on-surface-variant/50 font-medium">No tasks found for "<span class="text-primary">${escapeHtml(query)}</span>"</p>
      </div>
    `;
    showDropdown(dropdown);
    return;
  }

  const priorityConfig = {
    high: { color: "text-red-500", bg: "bg-red-50", label: "High" },
    medium: { color: "text-amber-500", bg: "bg-amber-50", label: "Medium" },
    low: { color: "text-green-500", bg: "bg-green-50", label: "Low" },
  };

  const statusConfig = {
    todo: { color: "text-red-500", bg: "bg-red-50", label: "To Do", icon: "radio_button_unchecked" },
    progress: { color: "text-blue-500", bg: "bg-blue-50", label: "In Progress", icon: "pending" },
    done: { color: "text-green-500", bg: "bg-green-50", label: "Done", icon: "task_alt" },
  };

  const itemsHTML = tasks
    .slice(0, 8) // Giới hạn 8 kết quả
    .map((task) => {
      const projectName = categoryMap[task.categoryId] || "Unknown Project";
      const priority = priorityConfig[task.taskPriority] || priorityConfig.low;
      const status = statusConfig[task.status] || statusConfig.todo;

      // Highlight từ khóa tìm kiếm trong tên task
      const highlightedName = highlightText(task.taskName, query);

      return `
        <div
          class="search-result-item flex items-start gap-3 px-4 py-3 hover:bg-surface-container-low cursor-pointer transition-colors duration-150 border-b border-outline-variant/20 last:border-b-0"
          data-task-id="${task.id}"
          data-category-id="${task.categoryId}"
        >
          <!-- Status icon -->
          <span class="material-symbols-outlined text-[18px] mt-0.5 flex-shrink-0 ${status.color}">${status.icon}</span>

          <!-- Task info -->
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-on-surface truncate leading-snug">${highlightedName}</p>

            ${task.taskDesc ? `<p class="text-xs text-on-surface-variant/60 mt-0.5 truncate">${escapeHtml(task.taskDesc)}</p>` : ""}

            <div class="flex items-center gap-2 mt-1.5 flex-wrap">
              <!-- Project badge -->
              <span class="inline-flex items-center gap-1 text-[10px] font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                <span class="material-symbols-outlined text-[10px]">folder</span>
                ${escapeHtml(projectName)}
              </span>

              <!-- Priority badge -->
              <span class="inline-flex items-center text-[10px] font-bold uppercase tracking-wide ${priority.color} ${priority.bg} px-2 py-0.5 rounded-full">
                ${priority.label}
              </span>

              <!-- Status badge -->
              <span class="inline-flex items-center text-[10px] font-medium ${status.color} ${status.bg} px-2 py-0.5 rounded-full">
                ${status.label}
              </span>

              ${task.dueDate ? `
              <!-- Due date -->
              <span class="inline-flex items-center gap-1 text-[10px] text-on-surface-variant/50">
                <span class="material-symbols-outlined text-[10px]">calendar_today</span>
                ${escapeHtml(task.dueDate)}
              </span>` : ""}
            </div>
          </div>

          <!-- Arrow -->
          <span class="material-symbols-outlined text-[16px] text-on-surface-variant/30 flex-shrink-0 mt-1">chevron_right</span>
        </div>
      `;
    })
    .join("");

  const totalText =
    tasks.length > 8
      ? `<div class="px-4 py-2 text-center text-[11px] text-on-surface-variant/40 border-t border-outline-variant/20">Showing 8 of ${tasks.length} results</div>`
      : "";

  dropdown.innerHTML = `
    <div class="px-4 py-2 border-b border-outline-variant/20 flex items-center justify-between">
      <span class="text-[11px] font-bold text-on-surface-variant/50 uppercase tracking-wider">Results</span>
      <span class="text-[11px] text-on-surface-variant/50">${tasks.length} task${tasks.length !== 1 ? "s" : ""} found</span>
    </div>
    ${itemsHTML}
    ${totalText}
  `;

  // Thêm event click để navigate tới project chứa task
  dropdown.querySelectorAll(".search-result-item").forEach((item) => {
    item.addEventListener("click", () => {
      const categoryId = item.getAttribute("data-category-id");
      navigateToProject(categoryId);
      hideDropdown(dropdown);
      document.getElementById("search-task-input").value = "";
    });
  });

  showDropdown(dropdown);
}

function navigateToProject(categoryId) {
  // Lưu active project và click vào project item tương ứng
  const projectItem = document.querySelector(
    `.project-item[project-id="${categoryId}"]`,
  );
  if (projectItem) {
    projectItem.click();
  } else {
    // Fallback: lưu vào localStorage và reload nếu cần
    localStorage.setItem("activeProjectId", categoryId);
  }
}

function showLoading(dropdown) {
  dropdown.innerHTML = `
    <div class="px-4 py-5 flex items-center justify-center gap-2">
      <div class="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin"></div>
      <span class="text-sm text-on-surface-variant/60">Searching...</span>
    </div>
  `;
  showDropdown(dropdown);
}

function showError(dropdown) {
  dropdown.innerHTML = `
    <div class="px-4 py-5 flex items-center gap-2 text-error">
      <span class="material-symbols-outlined text-[18px]">error</span>
      <span class="text-sm">Could not search. Please try again.</span>
    </div>
  `;
  showDropdown(dropdown);
}

function showDropdown(dropdown) {
  dropdown.classList.remove("hidden", "opacity-0", "scale-y-95");
  dropdown.classList.add("opacity-100", "scale-y-100");
}

function hideDropdown(dropdown) {
  dropdown.classList.add("hidden", "opacity-0", "scale-y-95");
  dropdown.classList.remove("opacity-100", "scale-y-100");
}

function highlightText(text, query) {
  if (!query) return escapeHtml(text);
  const escaped = escapeHtml(text);
  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escapedQuery})`, "gi");
  return escaped.replace(
    regex,
    '<mark class="bg-yellow-200 text-yellow-900 rounded px-0.5 not-italic font-semibold">$1</mark>',
  );
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
