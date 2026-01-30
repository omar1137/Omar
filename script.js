let reloadInterval = 30;
let countdown = reloadInterval;
let timer = null;
let isActive = true;
let blockedIPs = [];

/* ===== Reload ===== */
function startAutoReload() {
  clearInterval(timer);
  countdown = reloadInterval;
  document.getElementById("countdown").textContent = countdown;
  document.getElementById("reloadStatus").textContent = isActive ? "Active" : "Paused";

  timer = setInterval(() => {
    if (!isActive) return;

    countdown--;
    document.getElementById("countdown").textContent = countdown;

    if (countdown <= 0) {
      loadData();
      countdown = reloadInterval;
    }
  }, 1000);
}

function toggleReload() {
  isActive = !isActive;
  document.getElementById("reloadStatus").textContent = isActive ? "Active" : "Paused";
}

function changeInterval() {
  reloadInterval = parseInt(document.getElementById("intervalSelect").value);
  startAutoReload();
}

function manualReload() {
  loadData();
}

/* ===== Data ===== */
function loadData() {
  renderAlerts();
  renderLogs();
  renderChart();
}

/* ===== Alerts ===== */
function renderAlerts() {
  document.getElementById("alerts").innerHTML = `
    <div class="custom-alert alert-high">
      <b>Attack:</b> DDoS<br>
      <b>Source IP:</b> 192.168.1.15<br>
      <b>Target:</b> Camera<br>
      <b>Time:</b> 12:30
    </div>

    <div class="custom-alert alert-medium">
      <b>Attack:</b> Port Scan<br>
      <b>Source IP:</b> 192.168.1.60<br>
      <b>Target:</b> Router<br>
      <b>Time:</b> 12:20
    </div>

    <div class="custom-alert alert-low">
      <b>Attack:</b> Intrusion Attempt<br>
      <b>Source IP:</b> 10.0.0.8<br>
      <b>Target:</b> Sensor<br>
      <b>Time:</b> 12:10
    </div>
  `;
}


/* ===== Logs ===== */
function renderLogs() {
  document.getElementById("logs").innerHTML = `
    <li class="list-group-item">12:10 - Intrusion - 192.168.1.70</li>
    <li class="list-group-item">12:00 - Malware - 10.0.0.5</li>
  `;
}

/* ===== Block IP ===== */
function blockIP() {
  const ip = document.getElementById("ipInput").value;
  if (ip && !blockedIPs.includes(ip)) {
    blockedIPs.push(ip);
    renderBlockedIPs();
  }
}

function renderBlockedIPs() {
  const list = document.getElementById("blockedList");
  list.innerHTML = "";

  blockedIPs.forEach((ip, index) => {
    list.innerHTML += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <span>${ip}</span>
        <button class="btn btn-success btn-sm" onclick="unblockIP(${index})">
          Unblock IP
        </button>
      </li>
    `;
  });
}


/* ===== Chart ===== */
function renderChart() {
  const ctx = document.getElementById("attackChart");
  if (window.attackChartInstance) {
    window.attackChartInstance.destroy();
  }

  window.attackChartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['DDoS', 'Port Scan', 'Intrusion', 'Malware'],
      datasets: [{
        data: [10, 8, 5, 3]
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%'
    }
  });
}

startAutoReload();
loadData();