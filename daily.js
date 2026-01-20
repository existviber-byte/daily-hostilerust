const rewards = [
  { day: 1, name: "Kit Start", icon: "img/kit_start.png" },
  { day: 2, name: "100 Scrap", icon: "img/scrap.png" },
  { day: 3, name: "Kit Heal", icon: "img/kit_heal.png" },
  { day: 4, name: "VIP 1 день", icon: "img/vip.png" },
  { day: 5, name: "200 Scrap", icon: "img/scrap.png" },
  { day: 6, name: "Kit Food", icon: "img/kit_food.png" },
  { day: 7, name: "VIP 3 дня", icon: "img/vip.png" }
];

const today = 1; // позже можно заменить на реальное значение от сервера
const container = document.getElementById("rewards");

rewards.forEach(r => {
  const div = document.createElement("div");
  div.className = "reward";

  if (r.day < today) div.classList.add("claimed");
  else if (r.day === today) div.classList.add("active");
  else div.classList.add("locked");

  div.innerHTML = `
    <div class="day">День ${r.day}</div>
    <img src="${r.icon}">
    <div>${r.name}</div>
  `;

  container.appendChild(div);
});

document.getElementById("claimBtn").onclick = () => {
  alert("Награда отправлена на сервер!");
};
