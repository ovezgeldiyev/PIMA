// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
const basket = document.getElementById("basket");
if (menuBtn) {
  menuBtn.onclick = function () {
    menu.classList.toggle("active");
    menuBtn.classList.toggle("active");
    body.classList.toggle("active");
  };
  window.addEventListener("click", function (event) {
    if (event.target == menu) {
      menu.classList.remove("active");
      menuBtn.classList.remove("active");
      body.classList.remove("active");
    }
  });
}
// menu end
// basket start
const basketBtn = document.getElementById("basketBtn");
const basketClose = document.getElementById("basketClose");
if (basketBtn) {
  basketBtn.onclick = () => {
    basket.classList.toggle("active");
    body.classList.add("active");
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
  };
  basketClose.onclick = () => {
    basket.classList.remove("active");
    body.classList.remove("active");
  };
}
window.addEventListener("click", function (e) {
  if (e.target == basket) {
    basket.classList.remove("active");
    body.classList.remove("active");
  }
});
// basket end
// scroll start
let header = document.getElementById("header");
function scrollFunc() {
  if (window.pageYOffset >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.addEventListener("scroll", function (e) {
  scrollFunc();
});
// scroll end
// faq start
const tabBtn = document.querySelectorAll(".tabBtn");
const tabEvent = document.querySelectorAll(".tabEvent");
tabBtn.forEach((e) => {
  onTabClick(tabBtn, tabEvent, e);
});
function onTabClick(tabBtns, tabItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      const faq = currentBtn.parentElement.querySelector(".tabEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      tabBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      tabItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}
// faq end
// donate start
const donateBtn = document.getElementById("donateBtn");
if (donateBtn) {
  const donateContent = document.getElementById("donateContent");
  donateBtn.onclick = () => {
    donateBtn.classList.toggle("active");
    donateContent.classList.toggle("active");
  };
}
// donate end
// counter start
let numbers = document.getElementById("numbers");
if (numbers) {
  const counter = (EL) => {
    const duration = 700;
    const start = parseInt(EL.textContent, 10);
    const end = parseInt(EL.dataset.counter, 10);
    if (start === end) return;

    const range = end - start;
    let curr = start;

    const timeStart = Date.now();
    const loop = () => {
      let elaps = Date.now() - timeStart;
      if (elaps > duration) elaps = duration;
      const frac = elaps / duration;
      const step = frac * range;
      curr = start + step;
      EL.textContent = Math.trunc(curr);
      if (elaps < duration) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  };
  let numbers = document.getElementById("numbers");
  if (numbers) {
    function scrollCount() {
      if (
        window.pageYOffset + document.documentElement.clientHeight - 100 >=
        numbers.offsetTop
      ) {
        document.querySelectorAll("[data-counter]").forEach(counter);
      }
    }
    window.onscroll = function () {
      scrollCount();
    };
    scrollCount();
  }
}
// counter end
// video start
const playBtn = document.getElementById("videoPlay");
if (playBtn) {
  const banner = document.getElementById("banner");
  const video = document.getElementById("video");
  playBtn.addEventListener("click", function () {
    if (video.paused == true) {
      video.play();

      playBtn.classList.toggle("active");
      banner.classList.toggle("active");
    } else {
      video.pause();

      playBtn.classList.remove("active");
      banner.classList.remove("active");
    }
  });

  video.onclick = function () {
    if (video.paused == true) {
      video.play();

      playBtn.classList.toggle("active");
      banner.classList.toggle("active");
    } else {
      video.pause();

      playBtn.classList.remove("active");
      banner.classList.remove("active");
    }
  };
}
// video end

// termsSelect start
const select = document.querySelector(".termsSelect");
if (select) {
  const selected = select.querySelector(".termsSelect__selected");
  const options = select.querySelectorAll(".termsSelect__options li");
  const items = document.querySelectorAll(".termsItem");

  function showItem(targetId) {
    options.forEach((opt) => opt.classList.remove("active"));
    items.forEach((item) => item.classList.remove("active"));

    const targetOption = select.querySelector(`li[data-target="${targetId}"]`);
    const targetItem = document.querySelector(targetId);

    if (targetOption && targetItem) {
      targetOption.classList.add("active");
      targetItem.classList.add("active");

      const label = targetOption.querySelector("p").textContent;
      const icon = targetOption.querySelector("svg").outerHTML;
      selected.innerHTML = icon + `<p>${label}</p>`;
    }
  }

  options.forEach((option) => {
    option.addEventListener("click", () => {
      const targetId = option.getAttribute("data-target");
      showItem(targetId);
      select.classList.remove("open");
    });
  });

  selected.addEventListener("click", () => {
    select.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (!select.contains(e.target)) {
      select.classList.remove("open");
    }
  });

  const activeLi = select.querySelector("li.active");
  if (activeLi) {
    const initialTarget = activeLi.getAttribute("data-target");
    showItem(initialTarget);
  }
}
// termsSelect end



