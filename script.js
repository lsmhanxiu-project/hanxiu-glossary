const terms = [
  {
    zh: "汉绣",
    en: "Han embroidery",
    definition: "以荆楚文化为背景的区域性绣种。",
    source: "冯泽民《汉绣》，第×页（待核对）"
  }
];

const searchInput = document.getElementById("search");
const termList = document.getElementById("term-list");

function render(keyword = "") {
  termList.innerHTML = "";

  const filtered = terms.filter(item =>
    item.zh.includes(keyword) ||
    item.en.toLowerCase().includes(keyword.toLowerCase())
  );

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "term-card";
    card.innerHTML = `
      <h3>${item.zh}</h3>
      <p><strong>${item.en}</strong></p >
      <p>${item.definition}</p >
      <p>来源：${item.source}</p >
    `;
    termList.appendChild(card);
  });
}

searchInput.addEventListener("input", () => {
  render(searchInput.value.trim());
});

render();