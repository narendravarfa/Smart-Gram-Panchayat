new Chart(document.getElementById("facilityChart"), {
  type: "bar",
  data: { labels: ["Schools","Health","Banks","Water","Roads","Internet"], datasets: [{ label: "Coverage", data: [85,70,62,88,92,76], backgroundColor: "#0b7a5b" }] },
  options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } } }
});
