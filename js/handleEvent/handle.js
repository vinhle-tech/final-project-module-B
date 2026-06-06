export function closeBoard(btnClose, board) {
  btnClose.addEventListener("click", () => {
    board.classList.add("hidden");
  });
}
export function openBoard(btnOpen, board) {
  btnOpen.addEventListener("click", () => {
    board.classList.remove("hidden");
  });
}

export function onclickProjectItem() {
  const projects = document.querySelectorAll(".project-item");

  projects.forEach((project) => {
    project.addEventListener("click", (e) => {
      e.preventDefault();
      const projectItem = e.currentTarget;
      projects.forEach((pro) => {
        pro.classList.remove("active");
      });

      projectItem.classList.add("active");
    });
  });
}
