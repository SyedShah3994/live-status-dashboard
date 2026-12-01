const STATUS_LABELS = {
  operational: 'Operational',
  degraded: 'Degraded Performance',
  down: 'Major Outage'
};

function overallStatus(services) {
  const downCount = services.filter(function (s) { return s.status === 'down'; }).length;
  const degradedCount = services.filter(function (s) { return s.status === 'degraded'; }).length;

  if (downCount === services.length) {
    return { className: 'major', text: 'Major System Outage' };
  }
  if (downCount > 0) {
    return { className: 'partial', text: 'Partial System Outage' };
  }
  if (degradedCount > 0) {
    return { className: 'degraded', text: 'Degraded Performance' };
  }
  return { className: 'operational', text: 'All Systems Operational' };
}

async function loadStatus() {
  const response = await fetch('/api/status');
  const data = await response.json();

  document.getElementById('updated').textContent =
    'Last updated: ' + new Date(data.updatedAt).toLocaleTimeString();

  const overall = overallStatus(data.services);
  const banner = document.getElementById('banner');
  banner.className = 'banner ' + overall.className;
  banner.textContent = overall.text;

  const list = document.getElementById('services');
  list.innerHTML = '';

  data.services.forEach(function (service) {
    const row = document.createElement('div');
    row.className = 'component';

    const name = document.createElement('span');
    name.className = 'component-name';
    name.textContent = service.name;

    const status = document.createElement('span');
    status.className = 'component-status ' + service.status;
    status.textContent = STATUS_LABELS[service.status] || service.status;

    row.appendChild(name);
    row.appendChild(status);
    list.appendChild(row);
  });
}

loadStatus();
setInterval(loadStatus, 10000);
