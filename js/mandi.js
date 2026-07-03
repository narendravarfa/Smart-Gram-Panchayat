const mandiData = [
  ["Wheat","Sundarpur Mandi","₹2,380/qtl","42 t"],
  ["Mustard","Pragati Mandi","₹5,450/qtl","18 t"],
  ["Gram","Sundarpur Mandi","₹5,980/qtl","11 t"],
  ["Maize","District Mandi","₹2,120/qtl","25 t"]
];
const rows = document.getElementById("mandiRows");
const render = (filter = "all") => {
  rows.innerHTML = mandiData.filter((r) => filter === "all" || r[0] === filter).map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td><strong>${r[2]}</strong></td><td>${r[3]}</td></tr>`).join("");
};
render();
document.getElementById("commodityFilter").addEventListener("change", (e) => render(e.target.value));
new Chart(document.getElementById("mandiTrendChart"), {
  type: "line",
  data: { labels: ["Jan","Feb","Mar","Apr","May","Jun"], datasets: [{ label: "Wheat", data: [2210,2240,2260,2300,2340,2380], borderColor: "#0b7a5b", tension: .35 }, { label: "Mustard", data: [5100,5250,5380,5320,5450,5500], borderColor: "#f59f00", tension: .35 }] },
  options: { responsive: true, maintainAspectRatio: false }
});
