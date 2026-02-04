// ================= DATA =================
const data = {
  stats: {
    activeCases: 214,
    highRiskZones: 5,
    pendingRequests: 9,
    totalBeds: 80,
    availableBeds: 48
  },
  diseases: {
    Dengue: 48,
    Malaria: 30,
    "Viral Fever": 136
  },
  wards: [
    { 
      name: "Ward 1 – Railway Lines", 
      Dengue: 8, Malaria: 4, Viral: 18, 
      total: 30,
      center: [17.6699, 75.9064],
      risk: "medium"
    },
    { 
      name: "Ward 2 – Saat Rasta", 
      Dengue: 7, Malaria: 6, Viral: 22, 
      total: 35,
      center: [17.6599, 75.9164],
      risk: "medium"
    },
    { 
      name: "Ward 3 – Hotgi Road", 
      Dengue: 10, Malaria: 7, Viral: 28, 
      total: 45,
      center: [17.6499, 75.9264],
      risk: "high"
    },
    { 
      name: "Ward 4 – Vijapur Road", 
      Dengue: 9, Malaria: 5, Viral: 26, 
      total: 40,
      center: [17.6799, 75.8964],
      risk: "medium"
    },
    { 
      name: "Ward 5 – Budhwar Peth", 
      Dengue: 8, Malaria: 4, Viral: 32, 
      total: 44,
      center: [17.6549, 75.9014],
      risk: "high"
    },
    { 
      name: "Ward 6 – Akkalkot Road", 
      Dengue: 6, Malaria: 4, Viral: 10, 
      total: 20,
      center: [17.6399, 75.9114],
      risk: "low"
    }
  ],
  hospitals: [
    {
      name: "SMC Civil Hospital",
      totalBeds: 40,
      availableBeds: 28,
      doctors: 14,
      medicines: "Sufficient",
      Dengue: 20,
      Malaria: 12,
      Viral: 38,
      image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400&h=200&fit=crop",
      coords: [17.6599, 75.9064]
    },
    {
      name: "City Care Multispeciality",
      totalBeds: 25,
      availableBeds: 12,
      doctors: 9,
      medicines: "Moderate",
      Dengue: 16,
      Malaria: 10,
      Viral: 52,
      image: "https://images.unsplash.com/photo-1576765607924-3f7b8410a787?w=400&h=200&fit=crop",
      coords: [17.6649, 75.9114]
    },
    {
      name: "Lotus Children Hospital",
      totalBeds: 15,
      availableBeds: 8,
      doctors: 6,
      medicines: "Low",
      Dengue: 12,
      Malaria: 8,
      Viral: 46,
      image: "https://images.unsplash.com/photo-1600959907703-125ba1374a12?w=400&h=200&fit=crop",
      coords: [17.6549, 75.9014]
    }
  ],
  weeklyTrend: [145, 162, 178, 195, 188, 201, 214],
  // Heatmap data points [lat, lng, intensity]
  heatmapData: [
    // Ward 1 - Railway Lines (Medium intensity)
    [17.6699, 75.9064, 0.5],
    [17.6710, 75.9050, 0.4],
    [17.6685, 75.9080, 0.6],
    [17.6720, 75.9070, 0.3],
    
    // Ward 2 - Saat Rasta (Medium intensity)
    [17.6599, 75.9164, 0.5],
    [17.6610, 75.9150, 0.4],
    [17.6585, 75.9180, 0.5],
    [17.6620, 75.9140, 0.4],
    
    // Ward 3 - Hotgi Road (High intensity - outbreak)
    [17.6499, 75.9264, 0.9],
    [17.6510, 75.9250, 0.85],
    [17.6485, 75.9280, 0.95],
    [17.6520, 75.9240, 0.8],
    [17.6470, 75.9270, 0.9],
    [17.6530, 75.9260, 0.75],
    
    // Ward 4 - Vijapur Road (Medium intensity)
    [17.6799, 75.8964, 0.5],
    [17.6810, 75.8950, 0.4],
    [17.6785, 75.8980, 0.55],
    [17.6820, 75.8970, 0.35],
    
    // Ward 5 - Budhwar Peth (High intensity - outbreak)
    [17.6549, 75.9014, 0.85],
    [17.6560, 75.9000, 0.9],
    [17.6535, 75.9030, 0.8],
    [17.6570, 75.8990, 0.75],
    [17.6520, 75.9020, 0.95],
    [17.6580, 75.9010, 0.7],
    
    // Ward 6 - Akkalkot Road (Low intensity)
    [17.6399, 75.9114, 0.2],
    [17.6410, 75.9100, 0.15],
    [17.6385, 75.9130, 0.25],
    [17.6420, 75.9120, 0.1]
  ],
  // Individual case markers
  caseMarkers: [
    { lat: 17.6699, lng: 75.9064, disease: "Dengue", severity: "medium", patient: "Rahul M.", ward: "Ward 1" },
    { lat: 17.6710, lng: 75.9050, disease: "Viral Fever", severity: "low", patient: "Priya S.", ward: "Ward 1" },
    { lat: 17.6599, lng: 75.9164, disease: "Malaria", severity: "medium", patient: "Amit K.", ward: "Ward 2" },
    { lat: 17.6499, lng: 75.9264, disease: "Dengue", severity: "high", patient: "Sunita J.", ward: "Ward 3" },
    { lat: 17.6510, lng: 75.9250, disease: "Dengue", severity: "high", patient: "Vijay P.", ward: "Ward 3" },
    { lat: 17.6485, lng: 75.9280, disease: "Viral Fever", severity: "high", patient: "Meera R.", ward: "Ward 3" },
    { lat: 17.6799, lng: 75.8964, disease: "Malaria", severity: "medium", patient: "Kiran D.", ward: "Ward 4" },
    { lat: 17.6549, lng: 75.9014, disease: "Dengue", severity: "high", patient: "Ramesh P.", ward: "Ward 5" },
    { lat: 17.6560, lng: 75.9000, disease: "Viral Fever", severity: "high", patient: "Lakshmi V.", ward: "Ward 5" },
    { lat: 17.6399, lng: 75.9114, disease: "Viral Fever", severity: "low", patient: "Anil T.", ward: "Ward 6" }
  ]
};

// ================= MAP VARIABLES =================
let map;
let heatmapLayer;
let markersLayer;
let hospitalsLayer;
let wardsLayer;

// ================= ANIMATE COUNTER =================
function animateCounter(element, target, duration = 1500) {
  let start = 0;
  const increment = target / (duration / 16);
  
  function updateCounter() {
    start += increment;
    if (start < target) {
      element.innerText = Math.floor(start);
      requestAnimationFrame(updateCounter);
    } else {
      element.innerText = target;
    }
  }
  
  updateCounter();
}

// ================= INITIALIZE =================
document.addEventListener('DOMContentLoaded', () => {
  // Animate stat counters
  setTimeout(() => {
    animateCounter(document.getElementById("cases"), data.stats.activeCases);
    animateCounter(document.getElementById("zones"), data.stats.highRiskZones);
    animateCounter(document.getElementById("totalBeds"), data.stats.availableBeds);
  }, 500);

  initMap();
  initCharts();
  initTables();
  initHospitalCards();
  initScrollEffects();
  initMapControls();
});

// ================= LEAFLET MAP =================
function initMap() {
  // Initialize map centered on Solapur
  map = L.map('map', {
    center: [17.6599, 75.9064],
    zoom: 14,
    zoomControl: true,
    scrollWheelZoom: true
  });

  // Add tile layer (OpenStreetMap with custom styling)
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19
  }).addTo(map);

  // Alternative: Use CartoDB Positron for cleaner look
  // L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
  //   attribution: '© OpenStreetMap contributors, © CARTO',
  //   maxZoom: 19
  // }).addTo(map);

  // Initialize layers
  initHeatmapLayer();
  initWardPolygons();
  initCaseMarkers();
  initHospitalMarkers();
  
  // Add scale control
  L.control.scale({ position: 'bottomleft' }).addTo(map);
}

// ================= HEATMAP LAYER =================
function initHeatmapLayer() {
  heatmapLayer = L.heatLayer(data.heatmapData, {
    radius: 35,
    blur: 25,
    maxZoom: 17,
    max: 1.0,
    gradient: {
      0.0: '#22c55e',
      0.25: '#84cc16',
      0.5: '#fbbf24',
      0.75: '#f97316',
      1.0: '#ef4444'
    }
  }).addTo(map);
}

// ================= WARD POLYGONS =================
function initWardPolygons() {
  wardsLayer = L.layerGroup().addTo(map);
  
  // Define ward boundaries (approximate polygons for Solapur)
  const wardPolygons = [
    {
      name: "Ward 1 – Railway Lines",
      coords: [
        [17.6750, 75.9000],
        [17.6750, 75.9130],
        [17.6650, 75.9130],
        [17.6650, 75.9000]
      ],
      data: data.wards[0]
    },
    {
      name: "Ward 2 – Saat Rasta",
      coords: [
        [17.6650, 75.9100],
        [17.6650, 75.9230],
        [17.6550, 75.9230],
        [17.6550, 75.9100]
      ],
      data: data.wards[1]
    },
    {
      name: "Ward 3 – Hotgi Road",
      coords: [
        [17.6550, 75.9200],
        [17.6550, 75.9330],
        [17.6450, 75.9330],
        [17.6450, 75.9200]
      ],
      data: data.wards[2]
    },
    {
      name: "Ward 4 – Vijapur Road",
      coords: [
        [17.6850, 75.8900],
        [17.6850, 75.9030],
        [17.6750, 75.9030],
        [17.6750, 75.8900]
      ],
      data: data.wards[3]
    },
    {
      name: "Ward 5 – Budhwar Peth",
      coords: [
        [17.6600, 75.8950],
        [17.6600, 75.9080],
        [17.6500, 75.9080],
        [17.6500, 75.8950]
      ],
      data: data.wards[4]
    },
    {
      name: "Ward 6 – Akkalkot Road",
      coords: [
        [17.6450, 75.9050],
        [17.6450, 75.9180],
        [17.6350, 75.9180],
        [17.6350, 75.9050]
      ],
      data: data.wards[5]
    }
  ];

  wardPolygons.forEach(ward => {
    const riskColors = {
      low: { fill: '#22c55e', stroke: '#16a34a' },
      medium: { fill: '#f59e0b', stroke: '#d97706' },
      high: { fill: '#ef4444', stroke: '#dc2626' }
    };
    
    const colors = riskColors[ward.data.risk];
    
    const polygon = L.polygon(ward.coords, {
      color: colors.stroke,
      weight: 2,
      fillColor: colors.fill,
      fillOpacity: 0.2,
      className: 'ward-polygon'
    });
    
    polygon.bindPopup(createWardPopup(ward.data));
    
    polygon.on('mouseover', function(e) {
      this.setStyle({ fillOpacity: 0.4, weight: 3 });
      updateSelectedAreaInfo(ward.data);
    });
    
    polygon.on('mouseout', function(e) {
      this.setStyle({ fillOpacity: 0.2, weight: 2 });
    });
    
    polygon.on('click', function(e) {
      map.fitBounds(this.getBounds(), { padding: [50, 50] });
    });
    
    wardsLayer.addLayer(polygon);
  });
}

// ================= CASE MARKERS =================
function initCaseMarkers() {
  markersLayer = L.markerClusterGroup({
    spiderfyOnMaxZoom: true,
    showCoverageOnHover: false,
    maxClusterRadius: 50,
    iconCreateFunction: function(cluster) {
      const count = cluster.getChildCount();
      let className = 'marker-cluster-small';
      if (count > 10) className = 'marker-cluster-large';
      else if (count > 5) className = 'marker-cluster-medium';
      
      return L.divIcon({
        html: `<div><span>${count}</span></div>`,
        className: `marker-cluster ${className}`,
        iconSize: L.point(40, 40)
      });
    }
  });

  data.caseMarkers.forEach(caseData => {
    const marker = L.marker([caseData.lat, caseData.lng], {
      icon: createCaseIcon(caseData.severity)
    });
    
    marker.bindPopup(createCasePopup(caseData));
    
    marker.on('click', function() {
      updateSelectedAreaInfo({
        name: caseData.patient,
        ward: caseData.ward,
        disease: caseData.disease,
        severity: caseData.severity,
        type: 'case'
      });
    });
    
    markersLayer.addLayer(marker);
  });

  map.addLayer(markersLayer);
}

// ================= HOSPITAL MARKERS =================
function initHospitalMarkers() {
  hospitalsLayer = L.layerGroup().addTo(map);

  data.hospitals.forEach(hospital => {
    const icon = L.divIcon({
      className: 'custom-marker',
      html: `
        <div class="marker-pin marker-hospital">
          <i class="bi bi-hospital-fill" style="color: white;"></i>
        </div>
      `,
      iconSize: [30, 42],
      iconAnchor: [15, 42],
      popupAnchor: [0, -42]
    });

    const marker = L.marker(hospital.coords, { icon });
    marker.bindPopup(createHospitalPopup(hospital));
    
    marker.on('click', function() {
      updateSelectedAreaInfo({
        name: hospital.name,
        totalBeds: hospital.totalBeds,
        availableBeds: hospital.availableBeds,
        doctors: hospital.doctors,
        medicines: hospital.medicines,
        type: 'hospital'
      });
    });
    
    hospitalsLayer.addLayer(marker);
  });
}

// ================= CUSTOM ICONS =================
function createCaseIcon(severity) {
  const severityClass = {
    high: 'marker-case-high',
    medium: 'marker-case-medium',
    low: 'marker-case-low'
  };

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div class="marker-pin ${severityClass[severity]}">
        <i class="bi bi-person-fill" style="color: white;"></i>
      </div>
    `,
    iconSize: [30, 42],
    iconAnchor: [15, 42],
    popupAnchor: [0, -42]
  });
}

// ================= POPUPS =================
function createWardPopup(ward) {
  const riskBadge = {
    high: '<span class="popup-badge high">High Risk</span>',
    medium: '<span class="popup-badge medium">Medium Risk</span>',
    low: '<span class="popup-badge low">Low Risk</span>'
  };

  return `
    <div class="popup-content">
      <div class="popup-title">
        <i class="bi bi-geo-alt-fill text-primary"></i>
        ${ward.name}
        ${riskBadge[ward.risk]}
      </div>
      <div class="popup-stats">
        <div class="popup-stat">
          <span class="popup-stat-label">Total Cases</span>
          <span class="popup-stat-value">${ward.total}</span>
        </div>
        <div class="popup-stat">
          <span class="popup-stat-label">Dengue</span>
          <span class="popup-stat-value" style="color: #f59e0b;">${ward.Dengue}</span>
        </div>
        <div class="popup-stat">
          <span class="popup-stat-label">Malaria</span>
          <span class="popup-stat-value" style="color: #3b82f6;">${ward.Malaria}</span>
        </div>
        <div class="popup-stat">
          <span class="popup-stat-label">Viral Fever</span>
          <span class="popup-stat-value" style="color: #8b5cf6;">${ward.Viral}</span>
        </div>
      </div>
    </div>
  `;
}

function createCasePopup(caseData) {
  const severityBadge = {
    high: '<span class="popup-badge high">Critical</span>',
    medium: '<span class="popup-badge medium">Moderate</span>',
    low: '<span class="popup-badge low">Mild</span>'
  };

  return `
    <div class="popup-content">
      <div class="popup-title">
        <i class="bi bi-person-fill text-primary"></i>
        ${caseData.patient}
        ${severityBadge[caseData.severity]}
      </div>
      <div class="popup-stats">
        <div class="popup-stat">
          <span class="popup-stat-label">Disease</span>
          <span class="popup-stat-value">${caseData.disease}</span>
        </div>
        <div class="popup-stat">
          <span class="popup-stat-label">Ward</span>
          <span class="popup-stat-value">${caseData.ward}</span>
        </div>
      </div>
    </div>
  `;
}

function createHospitalPopup(hospital) {
  const bedPercent = Math.round((hospital.availableBeds / hospital.totalBeds) * 100);
  const medicineClass = hospital.medicines.toLowerCase();
  
  return `
    <div class="popup-content">
      <div class="popup-title">
        <i class="bi bi-hospital-fill text-primary"></i>
        ${hospital.name}
      </div>
      <div class="popup-stats">
        <div class="popup-stat">
          <span class="popup-stat-label">Available Beds</span>
          <span class="popup-stat-value">${hospital.availableBeds} / ${hospital.totalBeds}</span>
        </div>
        <div class="popup-stat">
          <span class="popup-stat-label">Doctors</span>
          <span class="popup-stat-value">${hospital.doctors}</span>
        </div>
        <div class="popup-stat">
          <span class="popup-stat-label">Medicines</span>
          <span class="popup-stat-value ${medicineClass}">${hospital.medicines}</span>
        </div>
        <div class="popup-stat">
          <span class="popup-stat-label">Active Cases</span>
          <span class="popup-stat-value">${hospital.Dengue + hospital.Malaria + hospital.Viral}</span>
        </div>
      </div>
    </div>
  `;
}

// ================= UPDATE SIDEBAR INFO =================
function updateSelectedAreaInfo(info) {
  const container = document.getElementById('selectedAreaInfo');
  
  if (info.type === 'case') {
    container.innerHTML = `
      <div class="selected-info">
        <h6 class="fw-bold mb-2">${info.name}</h6>
        <p class="mb-1"><strong>Ward:</strong> ${info.ward}</p>
        <p class="mb-1"><strong>Disease:</strong> ${info.disease}</p>
        <p class="mb-0"><strong>Severity:</strong> 
          <span class="badge bg-${info.severity === 'high' ? 'danger' : info.severity === 'medium' ? 'warning' : 'success'}">
            ${info.severity.charAt(0).toUpperCase() + info.severity.slice(1)}
          </span>
        </p>
      </div>
    `;
  } else if (info.type === 'hospital') {
    container.innerHTML = `
      <div class="selected-info">
        <h6 class="fw-bold mb-2">${info.name}</h6>
        <p class="mb-1"><strong>Beds:</strong> ${info.availableBeds}/${info.totalBeds} available</p>
        <p class="mb-1"><strong>Doctors:</strong> ${info.doctors}</p>
        <p class="mb-0"><strong>Medicines:</strong> ${info.medicines}</p>
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="selected-info">
        <h6 class="fw-bold mb-2">${info.name}</h6>
        <p class="mb-1"><strong>Total Cases:</strong> ${info.total}</p>
        <p class="mb-1"><strong>Dengue:</strong> ${info.Dengue}</p>
        <p class="mb-1"><strong>Malaria:</strong> ${info.Malaria}</p>
        <p class="mb-0"><strong>Viral Fever:</strong> ${info.Viral}</p>
      </div>
    `;
  }
}

// ================= MAP CONTROLS =================
function initMapControls() {
  // Layer toggles
  document.getElementById('layerHeatmap').addEventListener('change', function() {
    if (this.checked) {
      map.addLayer(heatmapLayer);
    } else {
      map.removeLayer(heatmapLayer);
    }
  });

  document.getElementById('layerMarkers').addEventListener('change', function() {
    if (this.checked) {
      map.addLayer(markersLayer);
    } else {
      map.removeLayer(markersLayer);
    }
  });

  document.getElementById('layerHospitals').addEventListener('change', function() {
    if (this.checked) {
      map.addLayer(hospitalsLayer);
    } else {
      map.removeLayer(hospitalsLayer);
    }
  });

  document.getElementById('layerWards').addEventListener('change', function() {
    if (this.checked) {
      map.addLayer(wardsLayer);
    } else {
      map.removeLayer(wardsLayer);
    }
  });

  // Disease filter
  document.getElementById('diseaseFilter').addEventListener('change', function() {
    filterByDisease(this.value);
  });

  // Refresh button
  document.getElementById('refreshMap').addEventListener('click', function() {
    this.innerHTML = '<i class="bi bi-arrow-repeat spin"></i> Refreshing...';
    setTimeout(() => {
      this.innerHTML = '<i class="bi bi-arrow-repeat"></i> Refresh';
      // Simulate data update
      updateMapData();
    }, 1000);
  });
}

function filterByDisease(disease) {
  if (disease === 'all') {
    // Show all markers
    map.removeLayer(markersLayer);
    initCaseMarkers();
    map.addLayer(markersLayer);
    
    // Reset heatmap
    map.removeLayer(heatmapLayer);
    initHeatmapLayer();
  } else {
    // Filter markers
    markersLayer.clearLayers();
    
    const filteredCases = data.caseMarkers.filter(c => 
      c.disease.toLowerCase().includes(disease)
    );
    
    filteredCases.forEach(caseData => {
      const marker = L.marker([caseData.lat, caseData.lng], {
        icon: createCaseIcon(caseData.severity)
      });
      marker.bindPopup(createCasePopup(caseData));
      markersLayer.addLayer(marker);
    });
  }
}

function updateMapData() {
  // Simulate random data updates
  data.heatmapData.forEach(point => {
    point[2] = Math.min(1, Math.max(0.1, point[2] + (Math.random() - 0.5) * 0.2));
  });
  
  // Refresh heatmap
  map.removeLayer(heatmapLayer);
  initHeatmapLayer();
  
  // Update stats
  document.getElementById('casesToday').textContent = Math.floor(Math.random() * 10) + 15;
}

// ================= CHARTS =================
function initCharts() {
  // Disease Distribution Pie Chart
  const diseaseCtx = document.getElementById('diseaseChart').getContext('2d');
  new Chart(diseaseCtx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(data.diseases),
      datasets: [{
        data: Object.values(data.diseases),
        backgroundColor: [
          'rgba(245, 158, 11, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(168, 85, 247, 0.8)'
        ],
        borderColor: [
          'rgba(245, 158, 11, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(168, 85, 247, 1)'
        ],
        borderWidth: 2,
        hoverOffset: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            usePointStyle: true,
            pointStyle: 'rectRounded',
            font: {
              family: "'Inter', sans-serif",
              size: 12
            }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(30, 41, 59, 0.9)',
          titleFont: { family: "'Inter', sans-serif", size: 14 },
          bodyFont: { family: "'Inter', sans-serif", size: 13 },
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label: function(context) {
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((context.parsed / total) * 100).toFixed(1);
              return `${context.label}: ${context.parsed} (${percentage}%)`;
            }
          }
        }
      },
      animation: {
        animateRotate: true,
        animateScale: true,
        duration: 1500,
        easing: 'easeOutQuart'
      }
    }
  });

  // Ward-wise Bar Chart
  const wardCtx = document.getElementById('wardChart').getContext('2d');
  new Chart(wardCtx, {
    type: 'bar',
    data: {
      labels: data.wards.map(w => w.name.split(' – ')[0]),
      datasets: [
        {
          label: 'Dengue',
          data: data.wards.map(w => w.Dengue),
          backgroundColor: 'rgba(245, 158, 11, 0.8)',
          borderColor: 'rgba(245, 158, 11, 1)',
          borderWidth: 1,
          borderRadius: 6,
          borderSkipped: false
        },
        {
          label: 'Malaria',
          data: data.wards.map(w => w.Malaria),
          backgroundColor: 'rgba(59, 130, 246, 0.8)',
          borderColor: 'rgba(59, 130, 246, 1)',
          borderWidth: 1,
          borderRadius: 6,
          borderSkipped: false
        },
        {
          label: 'Viral Fever',
          data: data.wards.map(w => w.Viral),
          backgroundColor: 'rgba(168, 85, 247, 0.8)',
          borderColor: 'rgba(168, 85, 247, 1)',
          borderWidth: 1,
          borderRadius: 6,
          borderSkipped: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          align: 'end',
          labels: {
            padding: 20,
            usePointStyle: true,
            pointStyle: 'rectRounded',
            font: {
              family: "'Inter', sans-serif",
              size: 12
            }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(30, 41, 59, 0.9)',
          titleFont: { family: "'Inter', sans-serif", size: 14 },
          bodyFont: { family: "'Inter', sans-serif", size: 13 },
          padding: 12,
          cornerRadius: 8,
          mode: 'index',
          intersect: false
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            font: { family: "'Inter', sans-serif", size: 11 }
          }
        },
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)',
            drawBorder: false
          },
          ticks: {
            font: { family: "'Inter', sans-serif", size: 11 }
          }
        }
      },
      animation: {
        duration: 1500,
        easing: 'easeOutQuart'
      }
    }
  });

  // Weekly Trend Line Chart
  const trendCtx = document.getElementById('trendChart').getContext('2d');
  const gradient = trendCtx.createLinearGradient(0, 0, 0, 320);
  gradient.addColorStop(0, 'rgba(79, 70, 229, 0.3)');
  gradient.addColorStop(1, 'rgba(79, 70, 229, 0)');

  new Chart(trendCtx, {
    type: 'line',
    data: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      datasets: [
        {
          label: 'Dengue',
          data: [35, 42, 45, 48],
          borderColor: 'rgba(245, 158, 11, 1)',
          backgroundColor: 'rgba(245, 158, 11, 0.1)',
          borderWidth: 3,
          tension: 0.4,
          fill: true
        },
        {
          label: 'Malaria',
          data: [28, 25, 32, 30],
          borderColor: 'rgba(59, 130, 246, 1)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 3,
          tension: 0.4,
          fill: true
        },
        {
          label: 'Viral Fever',
          data: [95, 110, 125, 136],
          borderColor: 'rgba(168, 85, 247, 1)',
          backgroundColor: 'rgba(168, 85, 247, 0.1)',
          borderWidth: 3,
          tension: 0.4,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false
      },
      plugins: {
        legend: {
          position: 'top',
          align: 'end',
          labels: {
            padding: 20,
            usePointStyle: true,
            pointStyle: 'circle',
            font: {
              family: "'Inter', sans-serif",
              size: 12
            }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(30, 41, 59, 0.9)',
          titleFont: { family: "'Inter', sans-serif", size: 14 },
          bodyFont: { family: "'Inter', sans-serif", size: 13 },
          padding: 12,
          cornerRadius: 8
        }
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            font: { family: "'Inter', sans-serif", size: 11 }
          }
        },
        y: {
          beginAtZero: true,
          grid: {
            color: 'rgba(0, 0, 0, 0.05)',
            drawBorder: false
          },
          ticks: {
            font: { family: "'Inter', sans-serif", size: 11 }
          }
        }
      },
      animation: {
        duration: 2000,
        easing: 'easeOutQuart'
      }
    }
  });

  // Recovery Rate Gauge Chart
  const recoveryCtx = document.getElementById('recoveryChart').getContext('2d');
  new Chart(recoveryCtx, {
    type: 'doughnut',
    data: {
      labels: ['Recovered', 'Active'],
      datasets: [{
        data: [87.5, 12.5],
        backgroundColor: [
          'rgba(16, 185, 129, 0.9)',
          'rgba(229, 231, 235, 0.5)'
        ],
        borderWidth: 0,
        circumference: 270,
        rotation: 225
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '75%',
      plugins: {
        legend: { display: false },
        tooltip: { enabled: false }
      },
      animation: {
        duration: 2000,
        easing: 'easeOutQuart'
      }
    }
  });
}

// ================= TABLES =================
function initTables() {
  // Disease Table
  const diseaseTable = document.getElementById("diseaseTable");
  diseaseTable.innerHTML = `
    <thead class="table-light">
      <tr>
        <th>Disease</th>
        <th>Active Cases</th>
        <th>Trend</th>
      </tr>
    </thead>
    <tbody>
      ${Object.entries(data.diseases).map(([disease, cases], index) => {
        const trends = ['up', 'down', 'up'];
        const trendIcons = {
          up: '<i class="bi bi-arrow-up-short text-danger"></i>',
          down: '<i class="bi bi-arrow-down-short text-success"></i>'
        };
        const diseaseClasses = {
          'Dengue': 'dengue',
          'Malaria': 'malaria',
          'Viral Fever': 'viral'
        };
        return `
          <tr>
            <td>
              <span class="disease-chip ${diseaseClasses[disease]}">${disease}</span>
            </td>
            <td><strong>${cases}</strong></td>
            <td>${trendIcons[trends[index]]}</td>
          </tr>
        `;
      }).join('')}
    </tbody>
  `;

  // Ward Table
  const wardTable = document.getElementById("wardTable");
  wardTable.innerHTML = `
    <thead class="table-light">
      <tr>
        <th>Ward</th>
        <th>Dengue</th>
        <th>Malaria</th>
        <th>Viral Fever</th>
        <th>Total</th>
        <th>Risk Level</th>
      </tr>
    </thead>
    <tbody>
      ${data.wards.map(w => {
        const total = w.Dengue + w.Malaria + w.Viral;
        const riskBadge = {
          high: '<span class="badge bg-danger">High</span>',
          medium: '<span class="badge bg-warning text-dark">Medium</span>',
          low: '<span class="badge bg-success">Low</span>'
        };
        return `
          <tr class="ward-row" data-ward="${w.name}">
            <td><strong>${w.name}</strong></td>
            <td><span class="disease-chip dengue">${w.Dengue}</span></td>
            <td><span class="disease-chip malaria">${w.Malaria}</span></td>
            <td><span class="disease-chip viral">${w.Viral}</span></td>
            <td><strong>${total}</strong></td>
            <td>${riskBadge[w.risk]}</td>
          </tr>
        `;
      }).join('')}
    </tbody>
  `;

  // Add click handler to ward rows
  document.querySelectorAll('.ward-row').forEach(row => {
    row.style.cursor = 'pointer';
    row.addEventListener('click', function() {
      const wardName = this.dataset.ward;
      const ward = data.wards.find(w => w.name === wardName);
      if (ward) {
        map.setView(ward.center, 15);
      }
    });
  });
}

// ================= HOSPITAL CARDS =================
function initHospitalCards() {
  const grid = document.getElementById("hospitalGrid");
  grid.innerHTML = "";
  
  data.hospitals.forEach((h, index) => {
    const percent = Math.round((h.availableBeds / h.totalBeds) * 100);
    let progressClass = 'high';
    if (percent < 30) progressClass = 'low';
    else if (percent < 60) progressClass = 'medium';
    
    const medicineClass = h.medicines.toLowerCase();
    
    const card = document.createElement("div");
    card.className = "col-lg-4 col-md-6";
    card.innerHTML = `
      <div class="hospital-card animate__animated animate__fadeInUp" style="animation-delay: ${index * 0.1}s">
        <img src="${h.image}" alt="${h.name}" class="hospital-img">
        <div class="hospital-body">
          <h5 class="hospital-name">${h.name}</h5>
          
          <div class="hospital-stat">
            <span class="hospital-stat-label">Available Beds</span>
            <span class="hospital-stat-value">${h.availableBeds} / ${h.totalBeds}</span>
          </div>
          
          <div class="bed-progress">
            <div class="bed-progress-bar ${progressClass}" style="width: ${percent}%"></div>
          </div>
          
          <div class="hospital-stat">
            <span class="hospital-stat-label">Doctors on Duty</span>
            <span class="hospital-stat-value">${h.doctors}</span>
          </div>
          
          <div class="hospital-stat">
            <span class="hospital-stat-label">Medicine Status</span>
            <span class="medicine-status ${medicineClass}">
              <i class="bi bi-${medicineClass === 'sufficient' ? 'check-circle' : medicineClass === 'moderate' ? 'exclamation-circle' : 'x-circle'}"></i>
              ${h.medicines}
            </span>
          </div>
          
          <div class="disease-stats">
            <span class="disease-chip dengue"><i class="bi bi-virus me-1"></i>Dengue: ${h.Dengue}</span>
            <span class="disease-chip malaria"><i class="bi bi-virus2 me-1"></i>Malaria: ${h.Malaria}</span>
            <span class="disease-chip viral"><i class="bi bi-thermometer-half me-1"></i>Viral: ${h.Viral}</span>
          </div>
          
          <div class="hospital-actions">
            <button class="hospital-btn contact" onclick="focusHospitalOnMap(${h.coords[0]}, ${h.coords[1]})">
              <i class="bi bi-geo-alt"></i> Locate
            </button>
            <button class="hospital-btn appointment">
              <i class="bi bi-calendar-plus"></i> Book
            </button>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Focus hospital on map
function focusHospitalOnMap(lat, lng) {
  map.setView([lat, lng], 16);
  document.getElementById('heatmap').scrollIntoView({ behavior: 'smooth' });
}

// ================= SCROLL EFFECTS =================
function initScrollEffects() {
  // Back to top button
  const backToTopBtn = document.getElementById('backToTop');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });
  
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate__animated', 'animate__fadeInUp');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.card').forEach(card => {
    observer.observe(card);
  });
}

// ================= BUTTON INTERACTIONS =================
document.querySelectorAll('.action-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    this.classList.add('animate__animated', 'animate__pulse');
    setTimeout(() => {
      this.classList.remove('animate__animated', 'animate__pulse');
    }, 500);
  });
});

// ================= TIME FILTER BUTTONS =================
document.querySelectorAll('#btnWeek, #btnMonth, #btnYear').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('#btnWeek, #btnMonth, #btnYear').forEach(b => {
      b.classList.remove('active');
    });
    this.classList.add('active');
  });
});

// ================= SIMULATE LIVE UPDATES =================
function simulateLiveUpdates() {
  setInterval(() => {
    // Update case count
    const casesElement = document.getElementById('cases');
    const currentCases = parseInt(casesElement.innerText);
    const change = Math.floor(Math.random() * 5) - 2;
    const newCases = Math.max(0, currentCases + change);
    casesElement.innerText = newCases;
    
    if (change > 0) {
      casesElement.classList.add('animate__animated', 'animate__flash');
      setTimeout(() => {
        casesElement.classList.remove('animate__animated', 'animate__flash');
      }, 500);
    }

    // Update heatmap intensity slightly
    updateMapData();
  }, 15000);
}

// Start live updates
simulateLiveUpdates();

// ================= MARKER CLUSTER STYLES =================
const style = document.createElement('style');
style.textContent = `
  .marker-cluster {
    background-clip: padding-box;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .marker-cluster div {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 12px;
    color: white;
  }
  
  .marker-cluster-small {
    background: rgba(34, 197, 94, 0.6);
  }
  .marker-cluster-small div {
    background: rgba(34, 197, 94, 0.9);
  }
  
  .marker-cluster-medium {
    background: rgba(245, 158, 11, 0.6);
  }
  .marker-cluster-medium div {
    background: rgba(245, 158, 11, 0.9);
  }
  
  .marker-cluster-large {
    background: rgba(239, 68, 68, 0.6);
  }
  .marker-cluster-large div {
    background: rgba(239, 68, 68, 0.9);
  }
  
  .spin {
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);