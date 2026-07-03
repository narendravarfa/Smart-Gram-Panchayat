fetch("https://api.open-meteo.com/v1/forecast?latitude=26.9124&longitude=75.7873&current=temperature_2m,weather_code")
  .then((res) => res.json())
  .then((data) => {
    if (!data.current) return;
    document.getElementById("homeTemp").textContent = `${Math.round(data.current.temperature_2m)}°C`;
    document.getElementById("homeWeatherText").textContent = "Public weather data loaded for the demo village area.";
  })
  .catch(() => document.getElementById("homeWeatherText").textContent = "Demo weather is displayed when live data is unavailable.");

new Chart(document.getElementById("mandiChart"), {
  type: "line",
  data: { labels: ["Mon","Tue","Wed","Thu","Fri"], datasets: [{ label: "Wheat", data: [2280,2320,2310,2350,2380], borderColor: "#0b7a5b", tension: .35 }] },
  options: { responsive: true, maintainAspectRatio: false }
});
new Chart(document.getElementById("spendChart"), {
  type: "doughnut",
  data: { labels: ["Roads","Water","Lights","Sanitation"], datasets: [{ data: [35,25,20,20], backgroundColor: ["#0b7a5b","#f59f00","#1769aa","#d94f70"] }] },
  options: { responsive: true, maintainAspectRatio: false }
});
