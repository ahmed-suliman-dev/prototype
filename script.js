// ===== DATA =====
const data = {
    pumps: [
        { id: 'P-01', label: 'Pump 01', status: 'ON', flow: 180, pressure: 5.2, speed: 100, runtime: 8420, power: 45, health: 96, unit: 'm³/h' },
        { id: 'P-02', label: 'Pump 02', status: 'ON', flow: 165, pressure: 5.0, speed: 95, runtime: 6100, power: 41, health: 92, unit: 'm³/h' },
        { id: 'P-03', label: 'Pump 03', status: 'OFF', flow: 0, pressure: 0, speed: 0, runtime: 12400, power: 0, health: 88, unit: 'm³/h' },
    ],
    valves: [
        { id: 'V-01', label: 'Valve 01', opening: 70, inletPressure: 5.2, outletPressure: 4.9, flow: 175, status: 'normal', unit: 'm³/h' },
        { id: 'V-02', label: 'Valve 02', opening: 60, inletPressure: 5.0, outletPressure: 4.7, flow: 150, status: 'normal', unit: 'm³/h' },
        { id: 'V-03', label: 'Valve 03', opening: 80, inletPressure: 4.8, outletPressure: 4.6, flow: 190, status: 'normal', unit: 'm³/h' },
    ],
    tanks: [
        { id: 'T-01', label: 'Tank 01', level: 62, capacity: 10000, inflow: 180, outflow: 175, status: 'normal', unit: '%' },
        { id: 'T-02', label: 'Tank 02', level: 78, capacity: 8000, inflow: 150, outflow: 140, status: 'normal', unit: '%' },
        { id: 'T-03', label: 'Tank 03', level: 45, capacity: 5000, inflow: 95, outflow: 100, status: 'warning', unit: '%' },
    ],
    quality: [
        { id: 'WQ-01', label: 'Station 01', ph: 7.2, chlorine: 1.1, turbidity: 0.4, temperature: 24, status: 'normal' },
        { id: 'WQ-02', label: 'Station 02', ph: 7.4, chlorine: 0.9, turbidity: 0.6, temperature: 25, status: 'normal' },
        { id: 'WQ-03', label: 'Station 03', ph: 7.0, chlorine: 1.3, turbidity: 1.2, temperature: 26, status: 'warning' },
    ],
    scenarios: [
        {
            id: 's01', number: '01', title: 'Pressure Sensor Fault', subtitle: 'PT-02 reports abnormal pressure spike',
            trustScore: 18, resultLabel: 'Sensor Fault', resultType: 'fault',
            description: 'PT-02 suddenly reports 8.7 bar while all surrounding sensors remain normal.',
            readings: [
                { id: 'PT-01', label: 'PT-01 Pressure', type: 'pressure', value: 5.2, normal: 5.2, unit: 'bar', status: 'normal', trust: 95 },
                { id: 'PT-02', label: 'PT-02 Pressure', type: 'pressure', value: 8.7, normal: 5.1, unit: 'bar', status: 'fault', trust: 18 },
                { id: 'FT-01', label: 'FT-01 Flow', type: 'flow', value: 180, normal: 178, unit: 'm³/h', status: 'normal', trust: 95 },
            ],
            message: 'PT-02 reports 8.7 bar, inconsistent with nearby pressure readings.'
        },
        {
            id: 's02', number: '02', title: 'Flow Sensor Fault', subtitle: 'FT-01 reports impossible flow rate',
            trustScore: 16, resultLabel: 'Sensor Fault', resultType: 'fault',
            description: 'Flow sensor FT-01 suddenly reports 310 m³/h while pump output remains unchanged.',
            readings: [
                { id: 'FT-01', label: 'FT-01 Flow', type: 'flow', value: 310, normal: 178, unit: 'm³/h', status: 'fault', trust: 16 },
                { id: 'PT-01', label: 'PT-01 Pressure', type: 'pressure', value: 5.2, normal: 5.2, unit: 'bar', status: 'normal', trust: 95 },
                { id: 'PT-02', label: 'PT-02 Pressure', type: 'pressure', value: 5.1, normal: 5.1, unit: 'bar', status: 'normal', trust: 95 },
            ],
            message: 'The measured flow is significantly higher than expected.'
        },
        {
            id: 's03', number: '03', title: 'Tank Level Sensor Fault', subtitle: 'Level drops 44% in 2 minutes',
            trustScore: 9, resultLabel: 'Sensor Fault', resultType: 'fault',
            description: 'Tank level sensor reports a drop from 62% to 18% in two minutes.',
            readings: [
                { id: 'LT-01', label: 'LT-01 Level', type: 'level', value: 18, normal: 62, unit: '%', status: 'fault', trust: 9 },
                { id: 'FT-IN', label: 'Inflow', type: 'flow', value: 180, normal: 180, unit: 'm³/h', status: 'normal', trust: 95 },
                { id: 'FT-OUT', label: 'Outflow', type: 'flow', value: 175, normal: 175, unit: 'm³/h', status: 'normal', trust: 95 },
            ],
            message: 'The reported tank level change is physically impossible.'
        },
        {
            id: 's04', number: '04', title: 'Valve Mismatch', subtitle: 'Valve position contradicts pressure and flow',
            trustScore: 55, resultLabel: 'Valve Likely', resultType: 'issue',
            description: 'Valve V-01 reports 70% opening, but outlet pressure and flow have dropped significantly.',
            readings: [
                { id: 'V-01', label: 'V-01 Opening', type: 'valve', value: 70, normal: 70, unit: '%', status: 'fault', trust: 55 },
                { id: 'PT-IN', label: 'Inlet Pressure', type: 'pressure', value: 5.2, normal: 5.2, unit: 'bar', status: 'normal', trust: 95 },
                { id: 'PT-OUT', label: 'Outlet Pressure', type: 'pressure', value: 3.8, normal: 4.9, unit: 'bar', status: 'warning', trust: 70 },
                { id: 'FT-01', label: 'Flow', type: 'flow', value: 120, normal: 175, unit: 'm³/h', status: 'warning', trust: 70 },
            ],
            message: 'Valve position contradicts measured pressure and flow.'
        },
        {
            id: 's05', number: '05', title: 'Pump Anomaly', subtitle: 'Multiple sensors confirm real pump degradation',
            trustScore: 48, resultLabel: 'Real Pump Issue', resultType: 'issue',
            description: 'Pump speed remains 100% but flow and pressure have dropped.',
            readings: [
                { id: 'P-01', label: 'Pump Flow', type: 'pump', value: 105, normal: 180, unit: 'm³/h', status: 'fault', trust: 48 },
                { id: 'PT-01', label: 'Pressure', type: 'pressure', value: 3.4, normal: 5.2, unit: 'bar', status: 'warning', trust: 70 },
                { id: 'FT-01', label: 'Flow Sensor', type: 'flow', value: 105, normal: 180, unit: 'm³/h', status: 'warning', trust: 70 },
            ],
            message: 'Multiple independent measurements indicate a real reduction in pump performance.'
        },
        {
            id: 's06', number: '06', title: 'Real Hydraulic Event', subtitle: 'Valve closure causes consistent changes',
            trustScore: 96, resultLabel: 'Real Network Event', resultType: 'real',
            description: 'Valve opening reduces from 70% to 40%. All changes are physically consistent.',
            readings: [
                { id: 'V-01', label: 'Valve Opening', type: 'valve', value: 40, normal: 70, unit: '%', status: 'normal', trust: 96 },
                { id: 'FT-01', label: 'Flow', type: 'flow', value: 125, normal: 180, unit: 'm³/h', status: 'normal', trust: 95 },
                { id: 'PT-OUT', label: 'Outlet Pressure', type: 'pressure', value: 3.7, normal: 4.9, unit: 'bar', status: 'normal', trust: 95 },
            ],
            message: 'The observed changes are consistent across multiple sensors.'
        }
    ]
};

// ===== HELPERS =====
function getTrustColor(score) {
    if (score >= 90) return 'trust-high';
    if (score >= 70) return 'trust-trusted';
    if (score >= 40) return 'trust-suspicious';
    return 'trust-untrusted';
}

function getStatusClass(status) {
    if (status === 'ON' || status === 'normal') return 'status-on';
    if (status === 'OFF') return 'status-off';
    if (status === 'warning') return 'status-warning';
    if (status === 'fault') return 'status-fault';
    return '';
}

function getResultClass(type) {
    if (type === 'fault') return 'text-red';
    if (type === 'issue') return 'text-amber';
    return 'text-emerald';
}

// ===== VIEWS =====
function renderOverview() {
    const totalSensors = 24;
    const faults = data.scenarios.filter(s => s.resultType === 'fault').length;
    const avgTrust = Math.round(data.scenarios.reduce((a, s) => a + s.trustScore, 0) / data.scenarios.length);

    const stats = [
        { label: 'Active Sensors', value: totalSensors, icon: 'fa-microchip', color: 'text-sky', bg: 'bg-sky' },
        { label: 'Pumps Online', value: data.pumps.filter(p => p.status === 'ON').length, icon: 'fa-bolt', color: 'text-cyan', bg: 'bg-sky' },
        { label: 'Tanks Monitored', value: data.tanks.length, icon: 'fa-water', color: 'text-blue', bg: 'bg-blue' },
        { label: 'Active Faults', value: faults, icon: 'fa-triangle-exclamation', color: 'text-red', bg: 'bg-red' },
    ];

    let html = `
        <div class="page-header">
            <h1>Overview</h1>
            <p>Real-time trust analysis across the water network</p>
        </div>
        <div class="stats-grid">
            ${stats.map(s => `
                <div class="stat-card">
                    <div>
                        <div class="stat-label">${s.label}</div>
                        <div class="stat-value">${s.value}</div>
                    </div>
                    <div class="stat-icon ${s.bg}"><i class="fas ${s.icon} ${s.color}"></i></div>
                </div>
            `).join('')}
        </div>
        <div class="grid-2">
            <div class="card">
                <div class="card-title"><i class="fas fa-shield-alt text-emerald"></i>Network Trust Health</div>
                <div style="display:flex;align-items:center;gap:24px;">
                    <div class="trust-gauge">
                        <div class="gauge-circle">
                            <svg viewBox="0 0 100 100">
                                <circle class="gauge-bg" cx="50" cy="50" r="40"/>
                                <circle class="gauge-progress" cx="50" cy="50" r="40"
                                    stroke-dasharray="${2 * Math.PI * 40}"
                                    stroke-dashoffset="${2 * Math.PI * 40 - (avgTrust / 100) * 2 * Math.PI * 40}"/>
                            </svg>
                            <div class="gauge-text">
                                <span class="percent">${avgTrust}%</span>
                                <span class="label">Avg Trust</span>
                            </div>
                        </div>
                    </div>
                    <div style="flex:1;">
                        <p style="font-size:14px;color:#cbd5e1;margin-bottom:12px;">
                            Sensor Trust AI evaluates every reading against neighboring sensors, equipment status, and hydraulic rules.
                        </p>
                        <div class="trust-legend">
                            <div class="trust-legend-item"><span class="dot" style="background:#34d399;"></span> 90–100% Highly Trusted</div>
                            <div class="trust-legend-item"><span class="dot" style="background:#4ade80;"></span> 70–89% Trusted</div>
                            <div class="trust-legend-item"><span class="dot" style="background:#fbbf24;"></span> 40–69% Suspicious</div>
                            <div class="trust-legend-item"><span class="dot" style="background:#ef4444;"></span> 0–39% Untrusted</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-title"><i class="fas fa-chart-line text-sky"></i>Quick Access</div>
                <div class="quick-access">
                    <button class="quick-btn" onclick="navigateTo('network')"><i class="fas fa-network-wired"></i>Network Map</button>
                    <button class="quick-btn" onclick="navigateTo('pumps')"><i class="fas fa-bolt"></i>Pumps</button>
                    <button class="quick-btn" onclick="navigateTo('tanks')"><i class="fas fa-water"></i>Tanks</button>
                    <button class="quick-btn" onclick="navigateTo('quality')"><i class="fas fa-water"></i>Water Quality</button>
                </div>
            </div>
        </div>
        <div>
            <h2 style="font-size:18px;font-weight:600;color:#f1f5f9;margin-bottom:16px;">Demo Scenarios</h2>
            <div class="scenario-grid">
                ${data.scenarios.map(s => `
                    <div class="scenario-card" onclick="navigateTo('scenarios')">
                        <div class="scenario-header">
                            <span class="scenario-number">SCENARIO ${s.number}</span>
                            <span class="scenario-trust ${getTrustColor(s.trustScore)}">${s.trustScore}%</span>
                        </div>
                        <div class="scenario-title">${s.title}</div>
                        <div class="scenario-subtitle">${s.subtitle}</div>
                        <div class="scenario-result ${getResultClass(s.resultType)}">${s.resultLabel}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    document.getElementById('contentArea').innerHTML = html;
}

function renderNetworkMap() {
    const nodes = [
        { id: 'tank-01', label: 'Tank 01', type: 'tank', x: 50, y: 60 },
        { id: 'pipe-1', label: '', type: 'pipe', x: 50, y: 140 },
        { id: 'pump-01', label: 'Pump 01', type: 'pump', x: 50, y: 210 },
        { id: 'pipe-2', label: '', type: 'pipe', x: 50, y: 280 },
        { id: 'valve-01', label: 'Valve 01', type: 'valve', x: 50, y: 350 },
        { id: 'pipe-3', label: '', type: 'pipe', x: 50, y: 420 },
        { id: 'pt-01', label: 'PT-01', type: 'sensor', x: 25, y: 490 },
        { id: 'pt-02', label: 'PT-02', type: 'sensor', x: 75, y: 490 },
        { id: 'pipe-4', label: '', type: 'pipe', x: 50, y: 560 },
    ];

    const edges = [
        ['tank-01', 'pipe-1'], ['pipe-1', 'pump-01'], ['pump-01', 'pipe-2'],
        ['pipe-2', 'valve-01'], ['valve-01', 'pipe-3'], ['pipe-3', 'pt-01'],
        ['pipe-3', 'pt-02'], ['pt-01', 'pipe-4'], ['pt-02', 'pipe-4']
    ];

    const icons = { tank: 'fa-water', pump: 'fa-tachometer-alt', valve: 'fa-cogs', sensor: 'fa-circle', pipe: 'fa-water' };
    const colors = { tank: 'text-blue', pump: 'text-cyan', valve: 'text-sky', sensor: 'text-slate', pipe: 'text-slate' };

    let html = `
        <div class="page-header">
            <h1>Network Map</h1>
            <p>Water distribution topology — Tank 01 to distribution sensors</p>
        </div>
        <div class="network-map">
            <svg style="position:absolute;inset:0;width:100%;height:100%;">
                ${edges.map(([from, to]) => {
                    const f = nodes.find(n => n.id === from);
                    const t = nodes.find(n => n.id === to);
                    return `<line x1="${f.x}%" y1="${f.y}" x2="${t.x}%" y2="${t.y}" stroke="rgb(51,133,208)" stroke-width="2" stroke-dasharray="4 4" opacity="0.4"/>`;
                }).join('')}
            </svg>
            ${nodes.map(node => `
                <div style="position:absolute;left:${node.x}%;top:${node.y}px;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:4px;">
                    ${node.type === 'pipe' 
                        ? `<div style="width:4px;height:40px;background:rgba(56,189,248,0.3);border-radius:999px;"></div>`
                        : `<div style="padding:12px;border-radius:12px;border:2px solid rgba(51,65,85,0.5);background:rgba(30,41,59,0.6);">
                            <i class="fas ${icons[node.type]} ${colors[node.type]}" style="font-size:20px;"></i>
                          </div>`
                    }
                    ${node.label ? `<span style="font-size:11px;color:#94a3b8;font-weight:500;">${node.label}</span>` : ''}
                </div>
            `).join('')}
        </div>
        <div class="stats-grid" style="margin-top:16px;">
            ${[
                { label: 'Tanks', count: 3, icon: 'fa-water', color: 'text-blue' },
                { label: 'Pumps', count: 3, icon: 'fa-tachometer-alt', color: 'text-cyan' },
                { label: 'Valves', count: 3, icon: 'fa-cogs', color: 'text-sky' },
                { label: 'Sensors', count: 15, icon: 'fa-microchip', color: 'text-slate' },
            ].map(item => `
                <div class="stat-card">
                    <div>
                        <div class="stat-label">${item.label}</div>
                        <div class="stat-value">${item.count}</div>
                    </div>
                    <div style="padding:12px;border-radius:8px;background:rgba(30,41,59,0.3);"><i class="fas ${item.icon} ${item.color}" style="font-size:24px;"></i></div>
                </div>
            `).join('')}
        </div>
    `;
    document.getElementById('contentArea').innerHTML = html;
}

function renderPumps() {
    let html = `
        <div class="page-header">
            <h1>Pumps</h1>
            <p>Pump status, performance, and health monitoring</p>
        </div>
        <div class="grid-3">
            ${data.pumps.map(p => `
                <div class="device-card">
                    <div class="device-header">
                        <div class="device-title">
                            <div class="icon" style="padding:12px;border-radius:8px;background:${p.status === 'ON' ? 'rgba(52,211,153,0.1)' : 'rgba(71,85,105,0.3)'};">
                                <i class="fas fa-bolt" style="font-size:20px;color:${p.status === 'ON' ? '#34d399' : '#64748b'}"></i>
                            </div>
                            <div>
                                <div class="name">${p.label}</div>
                                <div class="id">${p.id}</div>
                            </div>
                        </div>
                        <span class="device-status ${getStatusClass(p.status)}">${p.status}</span>
                    </div>
                    <div class="device-stats">
                        <div class="device-stat"><span class="label">Flow</span><span class="value">${p.flow} ${p.unit}</span></div>
                        <div class="device-stat"><span class="label">Pressure</span><span class="value">${p.pressure} bar</span></div>
                        <div class="device-stat"><span class="label">Speed</span><span class="value">${p.speed}%</span></div>
                        <div class="device-stat"><span class="label">Power</span><span class="value">${p.power} kW</span></div>
                        <div class="device-stat" style="grid-column:span 2;"><span class="label">Runtime</span><span class="value">${p.runtime.toLocaleString()} h</span></div>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-header">
                            <span class="label">Health</span>
                            <span class="value" style="color:${p.health >= 90 ? '#34d399' : p.health >= 70 ? '#fbbf24' : '#ef4444'};">${p.health}%</span>
                        </div>
                        <div class="progress-track">
                            <div class="progress-fill" style="width:${p.health}%;background:${p.health >= 90 ? '#34d399' : p.health >= 70 ? '#fbbf24' : '#ef4444'};"></div>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    document.getElementById('contentArea').innerHTML = html;
}

function renderValves() {
    let html = `
        <div class="page-header">
            <h1>Valves</h1>
            <p>Valve position, pressure differential, and flow control</p>
        </div>
        <div class="grid-3">
            ${data.valves.map(v => `
                <div class="device-card">
                    <div class="device-header">
                        <div class="device-title">
                            <div class="icon" style="padding:12px;border-radius:8px;background:rgba(56,189,248,0.1);">
                                <i class="fas fa-cogs" style="font-size:20px;color:#38bdf8;"></i>
                            </div>
                            <div>
                                <div class="name">${v.label}</div>
                                <div class="id">${v.id}</div>
                            </div>
                        </div>
                        <span class="device-status ${getStatusClass(v.status)}">${v.status}</span>
                    </div>
                    <div style="margin-bottom:16px;">
                        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
                            <span style="color:#94a3b8;">Opening</span>
                            <span style="color:#f1f5f9;font-weight:500;">${v.opening}%</span>
                        </div>
                        <div class="progress-track">
                            <div class="progress-fill" style="width:${v.opening}%;background:linear-gradient(90deg,#0ea5e9,#22d3ee);"></div>
                        </div>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;">
                        <div style="background:rgba(30,41,59,0.2);padding:8px;border-radius:8px;">
                            <div style="font-size:11px;color:#94a3b8;">Inlet</div>
                            <div style="font-size:14px;font-weight:500;color:#f1f5f9;">${v.inletPressure} bar</div>
                        </div>
                        <div style="background:rgba(30,41,59,0.2);padding:8px;border-radius:8px;">
                            <div style="font-size:11px;color:#94a3b8;">Outlet</div>
                            <div style="font-size:14px;font-weight:500;color:#f1f5f9;">${v.outletPressure} bar</div>
                        </div>
                        <div style="background:rgba(30,41,59,0.2);padding:8px;border-radius:8px;">
                            <div style="font-size:11px;color:#94a3b8;">Flow</div>
                            <div style="font-size:14px;font-weight:500;color:#f1f5f9;">${v.flow} ${v.unit}</div>
                        </div>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-header">
                            <span class="label">Pressure Drop</span>
                            <span class="value">${(v.inletPressure - v.outletPressure).toFixed(1)} bar</span>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    document.getElementById('contentArea').innerHTML = html;
}

function renderTanks() {
    let html = `
        <div class="page-header">
            <h1>Tanks</h1>
            <p>Tank levels, inflow/outflow balance, and capacity</p>
        </div>
        <div class="grid-3">
            ${data.tanks.map(t => {
                const net = t.inflow - t.outflow;
                return `
                    <div class="device-card">
                        <div class="device-header">
                            <div class="device-title">
                                <div class="icon" style="padding:12px;border-radius:8px;background:rgba(96,165,250,0.1);">
                                    <i class="fas fa-water" style="font-size:20px;color:#60a5fa;"></i>
                                </div>
                                <div>
                                    <div class="name">${t.label}</div>
                                    <div class="id">${t.id} · ${t.capacity.toLocaleString()} m³</div>
                                </div>
                            </div>
                            <span class="device-status ${getStatusClass(t.status)}">${t.status}</span>
                        </div>
                        <div class="tank-visual">
                            <div class="tank-fill" style="height:${t.level}%;"></div>
                            <div class="tank-level-text">${t.level}%</div>
                            <div style="position:absolute;top:8px;left:12px;right:12px;display:flex;justify-content:space-between;font-size:11px;color:#64748b;">
                                <span>100%</span>
                            </div>
                            <div style="position:absolute;bottom:8px;left:12px;right:12px;display:flex;justify-content:space-between;font-size:11px;color:#64748b;">
                                <span>0%</span>
                            </div>
                        </div>
                        <div class="tank-info">
                            <div class="tank-info-item">
                                <div class="label"><i class="fas fa-arrow-down" style="color:#34d399;"></i> Inflow</div>
                                <div class="value">${t.inflow}</div>
                            </div>
                            <div class="tank-info-item">
                                <div class="label"><i class="fas fa-arrow-up" style="color:#fbbf24;"></i> Outflow</div>
                                <div class="value">${t.outflow}</div>
                            </div>
                            <div class="tank-info-item">
                                <div class="label"><i class="fas fa-water"></i> Net</div>
                                <div class="value" style="color:${net >= 0 ? '#34d399' : '#fbbf24'};">${net >= 0 ? '+' : ''}${net}</div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;
    document.getElementById('contentArea').innerHTML = html;
}

function renderQuality() {
    let html = `
        <div class="page-header">
            <h1>Water Quality</h1>
            <p>pH, chlorine, turbidity, and temperature monitoring</p>
        </div>
        <div class="grid-3">
            ${data.quality.map(q => `
                <div class="device-card">
                    <div class="device-header">
                        <div class="device-title">
                            <div class="icon" style="padding:12px;border-radius:8px;background:rgba(45,212,191,0.1);">
                                <i class="fas fa-water" style="font-size:20px;color:#2dd4bf;"></i>
                            </div>
                            <div>
                                <div class="name">${q.label}</div>
                                <div class="id">${q.id}</div>
                            </div>
                        </div>
                        <span class="device-status ${getStatusClass(q.status)}">${q.status}</span>
                    </div>
                    <div class="quality-grid">
                        <div class="quality-item">
                            <div class="label"><i class="fas fa-flask" style="color:#a78bfa;"></i> pH</div>
                            <div class="value">${q.ph}</div>
                            <div class="bar"><div class="bar-fill" style="width:${(q.ph/14)*100}%;background:${q.ph >= 6.5 && q.ph <= 8.5 ? '#34d399' : '#fbbf24'};"></div></div>
                        </div>
                        <div class="quality-item">
                            <div class="label"><i class="fas fa-vial" style="color:#22d3ee;"></i> Chlorine</div>
                            <div class="value">${q.chlorine} <span style="font-size:12px;color:#94a3b8;">mg/L</span></div>
                            <div class="bar"><div class="bar-fill" style="width:${(q.chlorine/2)*100}%;background:${q.chlorine >= 0.5 && q.chlorine <= 1.5 ? '#34d399' : '#fbbf24'};"></div></div>
                        </div>
                        <div class="quality-item">
                            <div class="label"><i class="fas fa-water" style="color:#fbbf24;"></i> Turbidity</div>
                            <div class="value">${q.turbidity} <span style="font-size:12px;color:#94a3b8;">NTU</span></div>
                            <div class="bar"><div class="bar-fill" style="width:${(q.turbidity/2)*100}%;background:${q.turbidity <= 1 ? '#34d399' : '#fbbf24'};"></div></div>
                        </div>
                        <div class="quality-item">
                            <div class="label"><i class="fas fa-thermometer-half" style="color:#fb923c;"></i> Temp</div>
                            <div class="value">${q.temperature}°C</div>
                            <div class="bar"><div class="bar-fill" style="width:${(q.temperature/40)*100}%;background:#fb923c;"></div></div>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    document.getElementById('contentArea').innerHTML = html;
}

function renderSensors() {
    // جمع كل القراءات من السيناريوهات
    const readings = [];
    data.scenarios.forEach(s => s.readings.forEach(r => {
        if (!readings.find(x => x.id === r.id)) readings.push(r);
    }));

    let html = `
        <div class="page-header">
            <h1>Sensors</h1>
            <p>All sensor readings with trust analysis</p>
        </div>
        <div class="sensor-grid">
            ${readings.map(r => `
                <div class="sensor-card">
                    <div class="sensor-top">
                        <div>
                            <div class="sensor-label">${r.label}</div>
                            <div class="sensor-value" style="color:${r.status === 'fault' ? '#ef4444' : r.status === 'warning' ? '#fbbf24' : '#f1f5f9'}">
                                ${r.value} <span class="unit">${r.unit}</span>
                            </div>
                        </div>
                        <div class="sensor-trust ${getTrustColor(r.trust)}">${r.trust}%</div>
                    </div>
                    <div class="sensor-bar">
                        <div class="sensor-bar-fill" style="width:${r.trust}%;background:${r.trust >= 90 ? '#34d399' : r.trust >= 70 ? '#4ade80' : r.trust >= 40 ? '#fbbf24' : '#ef4444'};"></div>
                    </div>
                    ${r.status === 'fault' ? `<div style="font-size:12px;color:#ef4444;margin-top:8px;">⚠️ ${r.label} shows anomalous reading</div>` : ''}
                </div>
            `).join('')}
        </div>
    `;
    document.getElementById('contentArea').innerHTML = html;
}

function renderScenarios() {
    let activeId = 's01';
    let active = data.scenarios.find(s => s.id === activeId) || data.scenarios[0];

    function renderDetail(scenario) {
        const faultReading = scenario.readings.find(r => r.status === 'fault') || scenario.readings[0];
        const idx = data.scenarios.findIndex(s => s.id === scenario.id);

        let html = `
            <div class="page-header">
                <h1>Demo Scenarios</h1>
                <p>Six scenarios showing how Sensor Trust AI distinguishes sensor faults from real events</p>
            </div>
            <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:8px;margin-bottom:16px;">
                ${data.scenarios.map(s => `
                    <button onclick="showScenario('${s.id}')" style="flex-shrink:0;padding:8px 16px;border-radius:8px;border:1px solid ${s.id === scenario.id ? '#475569' : 'rgba(51,65,85,0.5)'};background:${s.id === scenario.id ? 'rgba(51,65,85,0.6)' : 'rgba(30,41,59,0.3)'};color:${s.id === scenario.id ? '#f1f5f9' : '#94a3b8'};font-size:13px;cursor:pointer;transition:all 0.2s;">
                        <span style="font-family:monospace;font-size:11px;color:#64748b;margin-right:6px;">${s.number}</span>${s.title}
                    </button>
                `).join('')}
            </div>
            <div class="scenario-detail">
                <div>
                    <div style="background:rgba(30,41,59,0.3);border:1px solid rgba(51,65,85,0.5);border-radius:12px;padding:20px;margin-bottom:16px;">
                        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                            <span style="padding:4px 10px;border-radius:4px;font-size:11px;font-family:monospace;background:rgba(51,65,85,0.4);color:#94a3b8;">SCENARIO ${scenario.number}</span>
                            <span style="padding:4px 12px;border-radius:999px;font-size:11px;font-weight:500;color:${scenario.resultType === 'fault' ? '#ef4444' : scenario.resultType === 'issue' ? '#fbbf24' : '#34d399'};background:${scenario.resultType === 'fault' ? 'rgba(239,68,68,0.2)' : scenario.resultType === 'issue' ? 'rgba(251,191,36,0.2)' : 'rgba(52,211,153,0.2)'};">${scenario.resultLabel}</span>
                        </div>
                        <h2 style="font-size:20px;font-weight:700;color:#f1f5f9;">${scenario.title}</h2>
                        <p style="font-size:14px;color:#94a3b8;margin-top:4px;">${scenario.subtitle}</p>
                        <p style="font-size:14px;color:#cbd5e1;margin-top:8px;line-height:1.6;">${scenario.description}</p>
                    </div>
                    <div>
                        <h3 style="font-size:13px;font-weight:600;color:#cbd5e1;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px;">Sensor Readings</h3>
                        <div class="scenario-readings">
                            ${scenario.readings.map(r => `
                                <div class="reading-card" style="background:${r.status === 'fault' ? 'rgba(239,68,68,0.1)' : r.status === 'warning' ? 'rgba(251,191,36,0.1)' : 'rgba(30,41,59,0.3)'};border-color:${r.status === 'fault' ? 'rgba(239,68,68,0.3)' : r.status === 'warning' ? 'rgba(251,191,36,0.3)' : 'rgba(51,65,85,0.5)'};">
                                    <div style="display:flex;justify-content:space-between;align-items:center;">
                                        <div>
                                            <div class="label">${r.label}</div>
                                            <div class="value" style="color:${r.status === 'fault' ? '#ef4444' : r.status === 'warning' ? '#fbbf24' : '#f1f5f9'};">${r.value} <span style="font-size:14px;font-weight:400;color:#94a3b8;">${r.unit}</span></div>
                                        </div>
                                        <div style="text-align:right;">
                                            <div style="font-size:11px;color:#64748b;">Normal</div>
                                            <div style="font-size:14px;color:#cbd5e1;">${r.normal} ${r.unit}</div>
                                        </div>
                                    </div>
                                    <div style="margin-top:8px;">
                                        <div class="sensor-bar">
                                            <div class="sensor-bar-fill" style="width:${r.trust}%;background:${r.trust >= 90 ? '#34d399' : r.trust >= 70 ? '#4ade80' : r.trust >= 40 ? '#fbbf24' : '#ef4444'};"></div>
                                        </div>
                                        <div style="display:flex;justify-content:flex-end;margin-top:2px;">
                                            <span style="font-size:12px;font-weight:700;${getTrustColor(r.trust)}">${r.trust}%</span>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
                <div>
                    <div style="background:rgba(30,41,59,0.3);border:1px solid rgba(51,65,85,0.5);border-radius:12px;padding:24px;margin-bottom:16px;">
                        <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px;">
                            <i class="fas fa-shield-alt" style="color:${scenario.resultType === 'real' ? '#34d399' : '#ef4444'};"></i>
                            <h3 style="font-size:13px;font-weight:600;color:#cbd5e1;text-transform:uppercase;letter-spacing:0.5px;">Trust Analysis</h3>
                        </div>
                        <div style="display:flex;justify-content:center;margin-bottom:16px;">
                            <div class="trust-gauge">
                                <div class="gauge-circle">
                                    <svg viewBox="0 0 100 100">
                                        <circle class="gauge-bg" cx="50" cy="50" r="40"/>
                                        <circle class="gauge-progress" cx="50" cy="50" r="40"
                                            stroke="${faultReading.trust >= 90 ? '#34d399' : faultReading.trust >= 70 ? '#4ade80' : faultReading.trust >= 40 ? '#fbbf24' : '#ef4444'}"
                                            stroke-dasharray="${2 * Math.PI * 40}"
                                            stroke-dashoffset="${2 * Math.PI * 40 - (faultReading.trust / 100) * 2 * Math.PI * 40}"/>
                                    </svg>
                                    <div class="gauge-text">
                                        <span class="percent" style="color:${faultReading.trust >= 90 ? '#34d399' : faultReading.trust >= 70 ? '#4ade80' : faultReading.trust >= 40 ? '#fbbf24' : '#ef4444'};">${faultReading.trust}%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        ${scenario.resultType !== 'real' ? `
                            <div style="background:rgba(56,189,248,0.1);border:1px solid rgba(56,189,248,0.3);border-radius:8px;padding:16px;margin-bottom:12px;">
                                <div style="font-size:11px;color:#94a3b8;">Estimated Value</div>
                                <div style="font-size:24px;font-weight:700;color:#38bdf8;">${faultReading.normal} ${faultReading.unit}</div>
                            </div>
                            <div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:8px;padding:16px;">
                                <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
                                    <i class="fas fa-bullseye" style="color:#ef4444;font-size:14px;"></i>
                                    <div style="font-size:14px;font-weight:500;color:#ef4444;">${faultReading.label} Anomaly Detected</div>
                                </div>
                                <div class="progress-track">
                                    <div class="progress-fill" style="width:${faultReading.trust}%;background:#ef4444;"></div>
                                </div>
                            </div>
                        ` : `
                            <div style="background:rgba(52,211,153,0.1);border:1px solid rgba(52,211,153,0.3);border-radius:8px;padding:16px;">
                                <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
                                    <i class="fas fa-check-circle" style="color:#34d399;"></i>
                                    <div style="font-size:14px;font-weight:500;color:#34d399;">Real Hydraulic Event</div>
                                </div>
                                <div class="progress-track">
                                    <div class="progress-fill" style="width:${faultReading.trust}%;background:#34d399;"></div>
                                </div>
                            </div>
                        `}
                    </div>
                    <div style="background:rgba(30,41,59,0.3);border:1px solid rgba(51,65,85,0.5);border-radius:12px;padding:20px;">
                        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                            <i class="fas fa-info-circle" style="color:#94a3b8;"></i>
                            <h3 style="font-size:13px;font-weight:600;color:#cbd5e1;text-transform:uppercase;letter-spacing:0.5px;">System Message</h3>
                        </div>
                        <p style="font-size:14px;color:#cbd5e1;font-style:italic;line-height:1.6;">"{scenario.message}"</p>
                    </div>
                </div>
            </div>
            <div class="scenario-nav">
                <button onclick="showScenario('${data.scenarios[Math.max(0, idx - 1)].id}')" ${idx === 0 ? 'disabled' : ''}>
                    <i class="fas fa-chevron-left"></i> Previous
                </button>
                <span class="counter">${scenario.number} / 06</span>
                <button onclick="showScenario('${data.scenarios[Math.min(data.scenarios.length - 1, idx + 1)].id}')" ${idx === data.scenarios.length - 1 ? 'disabled' : ''}>
                    Next <i class="fas fa-chevron-right"></i>
                </button>
            </div>
        `;
        document.getElementById('contentArea').innerHTML = html;
    }

    window.showScenario = function(id) {
        const s = data.scenarios.find(sc => sc.id === id);
        if (s) renderDetail(s);
    };

    renderDetail(active);
}

// ===== NAVIGATION =====
function navigateTo(view) {
    // تحديث التنقل
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    document.querySelector(`.nav-item[data-view="${view}"]`)?.classList.add('active');

    // إغلاق القائمة الجانبية على الموبايل
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('mobileOverlay').classList.add('hidden');

    // عرض الصفحة
    switch(view) {
        case 'overview': renderOverview(); break;
        case 'network': renderNetworkMap(); break;
        case 'pumps': renderPumps(); break;
        case 'valves': renderValves(); break;
        case 'tanks': renderTanks(); break;
        case 'quality': renderQuality(); break;
        case 'sensors': renderSensors(); break;
        case 'scenarios': renderScenarios(); break;
        default: renderOverview();
    }
}

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', function() {
    // روابط التنقل
    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', function() {
            navigateTo(this.dataset.view);
        });
    });

    // زر القائمة الجانبية للموبايل
    document.getElementById('menuToggle').addEventListener('click', function() {
        document.getElementById('sidebar').classList.toggle('open');
        document.getElementById('mobileOverlay').classList.toggle('hidden');
    });

    // إغلاق القائمة عند الضغط على الـ overlay
    document.getElementById('mobileOverlay').addEventListener('click', function() {
        document.getElementById('sidebar').classList.remove('open');
        this.classList.add('hidden');
    });

    // عرض الصفحة الافتراضية
    navigateTo('overview');
});

// جعل navigateTo متاح عالمياً
window.navigateTo = navigateTo;