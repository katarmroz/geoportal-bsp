const defaultCenter = [52.195, 21.025];
const defaultZoom = 12;

const map = L.map('map', {
    center: defaultCenter,
    zoom: defaultZoom
});

const ortofotomapa = L.tileLayer.wms('https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMS/StandardResolution', {
    layers: 'Raster',
    format: 'image/jpeg',
    transparent: false,
    attribution: '&copy; GUGiK – Ortofotomapa'
});

const osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
});

const openTopo = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
    maxZoom: 17,
    attribution: '&copy; OpenTopoMap'
});

const esriGray = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
    maxZoom: 16,
    attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
});

ortofotomapa.addTo(map);

function getZoneColor(typ) {
    if (typ === 'zakazana') return '#dc2626';
    if (typ === 'ograniczona') return '#f97316';
    if (typ === 'informacyjna') return '#eab308';
    return '#16a34a';
}

function getZoneLabel(typ) {
    if (typ === 'zakazana') return 'Zakazana';
    if (typ === 'ograniczona') return 'Ograniczona';
    if (typ === 'informacyjna') return 'Informacyjna';
    return 'Otwarta';
}

const strefyGroup = L.layerGroup().addTo(map);

function renderZones(filterType) {
    strefyGroup.clearLayers();
    const filtered = {
        type: "FeatureCollection",
        features: strefyGeoJSON.features.filter(f => filterType === 'wszystkie' || f.properties.typ === filterType)
    };

    L.geoJSON(filtered, {
        style: function (feature) {
            const color = getZoneColor(feature.properties.typ);
            return {
                color: color,
                weight: 2,
                fillColor: color,
                fillOpacity: 0.28
            };
        },
        onEachFeature: function (feature, layer) {
            const p = feature.properties;
            const color = getZoneColor(p.typ);
            layer.bindTooltip(`<b>${p.kod}</b><br>${p.max_wysokosc}`, { sticky: true });
            layer.bindPopup(
                `<div class="popup-card">` +
                `<div class="popup-header"><span class="popup-title">${p.kod}</span><span class="popup-badge" style="background:${color}">${getZoneLabel(p.typ)}</span></div>` +
                `<div class="popup-row"><b>Nazwa:</b> ${p.nazwa}</div>` +
                `<div class="popup-row"><b>Limit wysokości:</b> ${p.max_wysokosc}</div>` +
                `<div class="popup-row"><b>Koordynacja:</b> ${p.zgoda}</div>` +
                `<div class="popup-row"><b>Zasady:</b> ${p.opis}</div>` +
                `</div>`
            );
            layer.on('mouseover', function () {
                if (!this.isPopupOpen()) {
                    this.setStyle({ weight: 3.5, fillOpacity: 0.42 });
                }
            });
            layer.on('mouseout', function () {
                if (!this.isPopupOpen()) {
                    this.setStyle({ color: color, weight: 2, fillOpacity: 0.28 });
                }
            });
            layer.on('popupopen', function () {
                this.setStyle({ color: '#ffffff', weight: 3.5, fillOpacity: 0.5 });
            });
            layer.on('popupclose', function () {
                this.setStyle({ color: color, weight: 2, fillOpacity: 0.28 });
            });
        }
    }).addTo(strefyGroup);
}

renderZones('wszystkie');

const warstwaTras = L.geoJSON(trasyGeoJSON, {
    style: function () {
        return {
            color: '#7c3aed',
            weight: 3.5,
            dashArray: '8, 6',
            opacity: 0.9
        };
    },
    onEachFeature: function (feature, layer) {
        const p = feature.properties;
        layer.bindTooltip(p.nazwa, { sticky: true });
        layer.bindPopup(
            `<div class="popup-card">` +
            `<div class="popup-header"><span class="popup-title">${p.nazwa}</span><span class="popup-badge" style="background:#7c3aed">Trasa</span></div>` +
            `<div class="popup-row"><b>Cel misji:</b> ${p.cel}</div>` +
            `<div class="popup-row"><b>Wysokość przelotu:</b> ${p.wysokosc}</div>` +
            `<div class="popup-row"><b>Długość całkowita:</b> ${p.dlugosc}</div>` +
            `<div class="popup-row"><b>Szacowany czas:</b> ${p.czas}</div>` +
            `</div>`
        );
        layer.on('mouseover', function () {
            if (!this.isPopupOpen()) {
                this.setStyle({ weight: 5, opacity: 1 });
            }
        });
        layer.on('mouseout', function () {
            if (!this.isPopupOpen()) {
                this.setStyle({ color: '#7c3aed', weight: 3.5, dashArray: '8, 6', opacity: 0.9 });
            }
        });
        layer.on('popupopen', function () {
            this.setStyle({ color: '#a855f7', weight: 5.5, dashArray: null, opacity: 1 });
        });
        layer.on('popupclose', function () {
            this.setStyle({ color: '#7c3aed', weight: 3.5, dashArray: '8, 6', opacity: 0.9 });
        });
    }
}).addTo(map);

const warstwaVLOS = L.layerGroup();
const pointMarkersMap = {};

const warstwaPunktow = L.geoJSON(punktyStartoweGeoJSON, {
    pointToLayer: function (feature, latlng) {
        L.circle(latlng, {
            radius: 500,
            color: '#0284c7',
            weight: 1.5,
            dashArray: '5, 5',
            fillColor: '#0284c7',
            fillOpacity: 0.08,
            interactive: false
        }).addTo(warstwaVLOS);

        return L.circleMarker(latlng, {
            radius: 8,
            fillColor: '#2563eb',
            color: '#ffffff',
            weight: 2.5,
            opacity: 1,
            fillOpacity: 0.95
        });
    },
    onEachFeature: function (feature, layer) {
        const p = feature.properties;
        pointMarkersMap[p.id] = layer;
        layer.bindTooltip(p.nazwa, { direction: 'top', offset: [0, -8] });
        layer.bindPopup(
            `<div class="popup-card">` +
            `<div class="popup-header"><span class="popup-title">${p.nazwa}</span><span class="popup-badge" style="background:#2563eb">Start</span></div>` +
            `<div class="popup-row"><b>Nawierzchnia:</b> ${p.nawierzchnia}</div>` +
            `<div class="popup-row"><b>Widoczność VLOS:</b> ${p.vlos}</div>` +
            `<div class="popup-row"><b>Warunki wiatrowe:</b> ${p.wiatr}</div>` +
            `<div class="popup-row"><b>Uwagi:</b> ${p.uwagi}</div>` +
            `</div>`
        );
        layer.on('mouseover', function () {
            if (!this.isPopupOpen()) {
                this.setStyle({ radius: 10, fillColor: '#1d4ed8' });
            }
        });
        layer.on('mouseout', function () {
            if (!this.isPopupOpen()) {
                this.setStyle({ radius: 8, fillColor: '#2563eb', color: '#ffffff', weight: 2.5 });
            }
        });
        layer.on('popupopen', function () {
            this.setStyle({ radius: 11, fillColor: '#1d4ed8', color: '#facc15', weight: 3.5 });
        });
        layer.on('popupclose', function () {
            this.setStyle({ radius: 8, fillColor: '#2563eb', color: '#ffffff', weight: 2.5 });
        });
    }
}).addTo(map);

warstwaVLOS.addTo(map);

const baseMaps = {
    "Ortofotomapa (GUGiK WMS)": ortofotomapa,
    "OpenStreetMap (TMS)": osm,
    "OpenTopoMap (TMS)": openTopo,
    "Mapa minimalistyczna (Esri TMS)": esriGray
};

const overlayMaps = {
    "Strefy geograficzne BSP": strefyGroup,
    "Punkty startowe": warstwaPunktow,
    "Bufor zasięgu VLOS (500 m)": warstwaVLOS,
    "Planowane trasy nalotu": warstwaTras
};

L.control.layers(baseMaps, overlayMaps, { collapsed: false }).addTo(map);
L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(map);

L.control.polylineMeasure({
    position: 'topleft',
    unit: 'kilometres',
    showBearings: true,
    clearMeasurementsOnStop: false,
    showClearControl: true,
    showUnitControl: true,
    measureControlTitleOn: 'Włącz pomiar trasy nalotu (VLOS)',
    measureControlTitleOff: 'Wyłącz pomiar trasy',
    tooltipTextFinish: 'Kliknij, aby <b>zakończyć pomiar</b><br>',
    tooltipTextDelete: 'SHIFT + klik, aby <b>usunąć punkt</b>',
    tooltipTextMove: 'Przeciągnij, aby <b>przesunąć punkt</b><br>',
    tooltipTextResume: '<br>CTRL + klik, aby <b>wznowić pomiar</b>',
    tooltipTextAdd: 'CTRL + klik, aby <b>dodać punkt</b>'
}).addTo(map);

const legend = L.control({ position: 'bottomright' });
legend.onAdd = function () {
    const div = L.DomUtil.create('div', 'legend');
    div.innerHTML =
        '<h4>Legenda</h4>' +
        '<div class="legend-item"><span class="legend-color" style="background:#dc2626"></span>Strefa zakazana (DRA-P)</div>' +
        '<div class="legend-item"><span class="legend-color" style="background:#f97316"></span>Strefa ograniczona (DRA-R / CTR)</div>' +
        '<div class="legend-item"><span class="legend-color" style="background:#eab308"></span>Strefa informacyjna (DRA-I)</div>' +
        '<div class="legend-item"><span class="legend-color" style="background:#16a34a"></span>Strefa otwarta / testowa</div>' +
        '<div class="legend-item"><span class="legend-circle"></span>Punkt startowy BSP</div>' +
        '<div class="legend-item"><span class="legend-vlos"></span>Bufor zasięgu VLOS (500 m)</div>' +
        '<div class="legend-item"><span class="legend-line"></span>Planowana trasa nalotu</div>';
    return div;
};
legend.addTo(map);

document.getElementById('stat-zones').textContent = strefyGeoJSON.features.length;
document.getElementById('stat-points').textContent = punktyStartoweGeoJSON.features.length;
document.getElementById('stat-routes').textContent = trasyGeoJSON.features.length;

const pointListContainer = document.getElementById('point-list');
punktyStartoweGeoJSON.features.forEach(feature => {
    const p = feature.properties;
    const coords = feature.geometry.coordinates;
    const item = document.createElement('div');
    item.className = 'point-item';
    item.innerHTML =
        `<div class="point-item-title">${p.nazwa}</div>` +
        `<div class="point-item-sub">VLOS: ${p.vlos}</div>`;
    item.addEventListener('click', () => {
        map.flyTo([coords[1], coords[0]], 15, { duration: 0.9 });
        setTimeout(() => {
            if (pointMarkersMap[p.id]) {
                pointMarkersMap[p.id].openPopup();
            }
        }, 900);
    });
    pointListContainer.appendChild(item);
});

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderZones(btn.getAttribute('data-type'));
    });
});

const checkboxes = document.querySelectorAll('.preflight-cb');
const progressFill = document.getElementById('progress-fill');
const progressLabel = document.getElementById('progress-label');

checkboxes.forEach(cb => {
    cb.addEventListener('change', () => {
        const checkedCount = document.querySelectorAll('.preflight-cb:checked').length;
        const percent = Math.round((checkedCount / checkboxes.length) * 100);
        progressFill.style.width = percent + '%';
        progressLabel.textContent = percent + '%';
    });
});

const coordsBar = document.getElementById('coords-bar');
function updateCoords(lat, lng) {
    coordsBar.textContent = `WGS84: ${lat.toFixed(5)}° N, ${lng.toFixed(5)}° E | Zoom: ${map.getZoom()}`;
}
map.on('mousemove', e => updateCoords(e.latlng.lat, e.latlng.lng));
map.on('zoomend', () => {
    const c = map.getCenter();
    updateCoords(c.lat, c.lng);
});

const sidebar = document.getElementById('sidebar');
const btnToggle = document.getElementById('btn-toggle-sidebar');
btnToggle.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    btnToggle.textContent = sidebar.classList.contains('collapsed') ? 'Pokaż panel' : 'Ukryj panel';
    setTimeout(() => map.invalidateSize(), 280);
});

document.getElementById('btn-reset-view').addEventListener('click', () => {
    map.flyTo(defaultCenter, defaultZoom, { duration: 0.8 });
});