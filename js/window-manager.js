// Window Manager: activation, controls, dragging, taskbar
export class WindowManager {
  constructor(root = document) {
    this.root = root;
    this.windows = new Map();
    this.zIndex = 100;
    this._initWindows();
    this.updateTaskbar();
    this._bindGlobalClicks();
  }

  _initWindows() {
    const windowElements = this.root.querySelectorAll(".window");
    windowElements.forEach((el) => {
      this.windows.set(el.id, {
        element: el,
        minimized: el.classList.contains("minimized"),
        maximized: false,
        originalSize: null,
        originalPosition: null,
      });

      // Controls
      el.querySelectorAll(".window-control").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const action = btn.dataset.action;
          const id = el.id;
          if (action === "minimize") this.minimize(id);
          if (action === "maximize") this.maximize(id);
          if (action === "close") this.close(id);
        });
      });

      // Dragging
      this.makeDraggable(el);

      // Activation
      el.addEventListener("mousedown", () => this.activate(el.id));
    });
  }

  makeDraggable(element) {
    let isDragging = false;
    let currentX, currentY, initialX, initialY;
    let xOffset = 0,
      yOffset = 0;
    const header = element.querySelector(".window-header");

    const dragStart = (e) => {
      if (e.target.classList.contains("window-control")) return;
      initialX = e.clientX - xOffset;
      initialY = e.clientY - yOffset;
      if (e.target === header || header.contains(e.target)) isDragging = true;
    };

    const dragMove = (e) => {
      if (!isDragging) return;
      e.preventDefault();
      currentX = e.clientX - initialX;
      currentY = e.clientY - initialY;
      xOffset = currentX;
      yOffset = currentY;
      element.style.left = currentX + "px";
      element.style.top = Math.max(0, currentY) + "px";
    };

    const dragEnd = () => {
      initialX = currentX;
      initialY = currentY;
      isDragging = false;
    };

    header.addEventListener("mousedown", dragStart);
    document.addEventListener("mousemove", dragMove);
    document.addEventListener("mouseup", dragEnd);
  }

  show(id) {
    const w = this.windows.get(id);
    if (!w) return;
    w.element.classList.remove("minimized");
    w.minimized = false;
    this.activate(id);
    this.updateTaskbar();
  }

  minimize(id) {
    const w = this.windows.get(id);
    if (!w) return;
    w.element.classList.add("minimized");
    w.minimized = true;
    this.updateTaskbar();
  }

  maximize(id) {
    const w = this.windows.get(id);
    if (!w) return;
    if (!w.maximized) {
      w.originalSize = {
        width: w.element.style.width || w.element.offsetWidth + "px",
        height: w.element.style.height || w.element.offsetHeight + "px",
      };
      w.originalPosition = {
        left: w.element.style.left || "0px",
        top: w.element.style.top || "0px",
      };
      w.element.style.left = "0px";
      w.element.style.top = "0px";
      w.element.style.width = "100%";
      w.element.style.height = "calc(100vh - 40px)";
      w.maximized = true;
    } else {
      w.element.style.left = w.originalPosition.left;
      w.element.style.top = w.originalPosition.top;
      w.element.style.width = w.originalSize.width;
      w.element.style.height = w.originalSize.height;
      w.maximized = false;
    }
  }

  close(id) {
    const w = this.windows.get(id);
    if (!w) return;
    w.element.style.display = "none";
    this.updateTaskbar();
  }

  activate(id) {
    this.root.querySelectorAll(".window").forEach((el) => {
      el.classList.remove("active");
      el.querySelector(".window-header").classList.add("inactive");
    });
    const w = this.windows.get(id);
    if (!w || w.minimized) return;
    w.element.classList.add("active");
    w.element.querySelector(".window-header").classList.remove("inactive");
    w.element.style.zIndex = ++this.zIndex;
  }

  updateTaskbar() {
    const taskbar = this.root.getElementById("taskbar-items");
    taskbar.innerHTML = "";
    this.windows.forEach((w, id) => {
      if (w.element.style.display !== "none") {
        const item = document.createElement("div");
        item.className = "taskbar-item";
        item.dataset.window = id;
        item.textContent = w.element.querySelector(".window-title").textContent;
        if (!w.minimized) item.classList.add("active");
        taskbar.appendChild(item);
      }
    });
  }

  _bindGlobalClicks() {
    document.addEventListener("click", (e) => {
      if (!e.target.classList.contains("taskbar-item")) return;
      const id = e.target.dataset.window;
      const w = this.windows.get(id);
      if (!w) return;
      if (w.minimized) this.show(id);
      else this.minimize(id);
    });
  }

  handleResize() {
    this.windows.forEach((w) => {
      if (w.maximized) {
        w.element.style.width = "100%";
        w.element.style.height = "calc(100vh - 40px)";
      }
    });
  }
}
