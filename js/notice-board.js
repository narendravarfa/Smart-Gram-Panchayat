const notices = [
  ["12 Jul 2026","Gram Sabha Meeting","Water conservation, sanitation and school repairs agenda."],
  ["15 Jul 2026","Scholarship Camp","Document verification for eligible students."],
  ["18 Jul 2026","Vaccination Day","Health sub-centre outreach camp."],
  ["21 Jul 2026","Street Light Maintenance","Ward 3 and Ward 4 maintenance route."],
  ["25 Jul 2026","MGNREGA Work Demand","Citizens may submit work demand forms at the office."]
];
const grid = document.getElementById("noticeGrid");
const paint = (q = "") => {
  grid.innerHTML = notices.filter((n) => n.join(" ").toLowerCase().includes(q.toLowerCase())).map((n) => `<div class="col-md-6 col-xl-4"><article class="notice-card"><span class="badge text-bg-success">${n[0]}</span><h3>${n[1]}</h3><p>${n[2]}</p></article></div>`).join("");
};
paint();
document.getElementById("noticeFilter").addEventListener("input", (e) => paint(e.target.value));
