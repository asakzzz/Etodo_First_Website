/* navbar */
const tabs = document.querySelectorAll(".slide-tabs li");
const cursor = document.getElementById("cursor");
const container = document.getElementById("tabs");

tabs.forEach((tab) => {
  tab.addEventListener("mouseenter", () => {
    const rect = tab.getBoundingClientRect();
    cursor.style.left = tab.offsetLeft + "px";
    cursor.style.width = rect.width + "px";
    cursor.style.opacity = "1";
  });
});

container.addEventListener("mouseleave", () => {
  cursor.style.opacity = "0";
});
