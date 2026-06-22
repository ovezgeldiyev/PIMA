document.addEventListener("DOMContentLoaded", () => {
  const initFilterSection = (sectionSelector, itemsPerPage = 5) => {
    const section = document.querySelector(sectionSelector);
    if (!section) return;

    const tabButtons = section.querySelectorAll(".projectsTop__tabs button");
    const itemsContainer = section.querySelector(".projects__inner-col");
    if (!itemsContainer) return;

    const items = itemsContainer.querySelectorAll(".projectsItem");
    const pagination = section.querySelector(".pagination");
    if (!pagination) return;

    const paginationRow = pagination.querySelector(".pagination__row");
    const prevBtn = pagination.querySelector(".prev");
    const nextBtn = pagination.querySelector(".next");

    let currentCategory = "All Categories";
    let currentPage = 1;
    let filteredItems = [...items];

    const filterItems = (category) => {
      currentCategory = category;
      currentPage = 1;

      filteredItems =
        category === "All Categories"
          ? [...items]
          : [...items].filter(
              (item) => item.dataset.category?.trim() === category.trim()
            );

      updatePagination();
      renderItems();
    };

    const createPaginationButtons = (totalPages) => {
      paginationRow.innerHTML = "";

      const addButton = (num, isActive = false) => {
        const btn = document.createElement("button");
        btn.textContent = num;
        if (isActive) btn.classList.add("active");
        btn.addEventListener("click", () => {
          currentPage = num;
          renderItems();
          updatePagination();
        });
        paginationRow.appendChild(btn);
      };

      const addDots = () => {
        const dots = document.createElement("button");
        dots.classList.add("dots");
        dots.textContent = "...";
        dots.disabled = true;
        paginationRow.appendChild(dots);
      };

      if (totalPages <= 4) {
        for (let i = 1; i <= totalPages; i++) {
          addButton(i, i === currentPage);
        }
        return;
      }

      if (currentPage <= 3) {
        for (let i = 1; i <= 3; i++) addButton(i, i === currentPage);
        addDots();
        addButton(totalPages);
      } else if (currentPage >= totalPages - 2) {
        addButton(1);
        addDots();
        for (let i = totalPages - 2; i <= totalPages; i++)
          addButton(i, i === currentPage);
      } else {
        addButton(1);
        addDots();
        addButton(currentPage - 1);
        addButton(currentPage, true);
        addButton(currentPage + 1);
        addDots();
        addButton(totalPages);
      }
    };

    const updatePagination = () => {
      const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

      if (filteredItems.length <= itemsPerPage) {
        pagination.style.display = "none";
        return;
      } else {
        pagination.style.display = "flex";
      }

      createPaginationButtons(totalPages);

      prevBtn.disabled = currentPage === 1;
      nextBtn.disabled = currentPage === totalPages;
    };

    const renderItems = () => {
      items.forEach((item) => (item.style.display = "none"));
      const start = (currentPage - 1) * itemsPerPage;
      const visibleItems = filteredItems.slice(start, start + itemsPerPage);
      visibleItems.forEach((item) => (item.style.display = "flex"));
    };

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        filterItems(btn.textContent);
      });
    });

    prevBtn.addEventListener("click", () => {
      if (currentPage > 1) {
        currentPage--;
        renderItems();
        updatePagination();
      }
    });
    nextBtn.addEventListener("click", () => {
      const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
      if (currentPage < totalPages) {
        currentPage++;
        renderItems();
        updatePagination();
      }
    });

    filterItems("All Categories");
  };

  initFilterSection(".projects");
  initFilterSection(".news");
  initFilterSection(".campaigns");
});
