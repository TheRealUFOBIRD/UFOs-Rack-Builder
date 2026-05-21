"use strict";

const rackSizes = [
  { id: "6u-wall", name: "6U Wandrack", units: 6, depth: "450 mm", example: "Kleines Netzwerk- oder Hausanschlussrack" },
  { id: "12u-wall", name: "12U Wandrack", units: 12, depth: "600 mm", example: "Kompakter Schrank für Switches, Router und Patchfelder" },
  { id: "18u-edge", name: "18U Edge-Rack", units: 18, depth: "800 mm", example: "Außenstelle oder kleiner Serverraum" },
  { id: "24u-half", name: "24U Half-Height Rack", units: 24, depth: "1000 mm", example: "Halbhohes IT-Rack für gemischte Infrastruktur" },
  { id: "42u-dc", name: "42U Serverschrank", units: 42, depth: "1000 mm", example: "Klassischer 19-Zoll-Schrank im Rechenzentrum" },
  { id: "45u-dc", name: "45U High-Density Rack", units: 45, depth: "1200 mm", example: "Hoher Datacenter-Schrank mit mehr Reserve" },
  { id: "48u-tall", name: "48U Tall Rack", units: 48, depth: "1200 mm", example: "Sehr hohes Rack für dichte Bestückung" }
];

const parts = [
  { id: "patch", name: "24-Port Patchpanel", units: 1, category: "Netzwerk", color: "#475569", kind: "network", power: "0 W", weight: "2 kg" },
  { id: "switch", name: "1U Access Switch", units: 1, category: "Netzwerk", color: "#0f766e", kind: "network", power: "45 W", weight: "4 kg" },
  { id: "switch48", name: "1U 48-Port PoE Switch", units: 1, category: "Netzwerk", color: "#047857", kind: "network", power: "180 W", weight: "6 kg" },
  { id: "coreSwitch2u", name: "2U Core Switch", units: 2, category: "Netzwerk", color: "#0e7490", kind: "network", power: "320 W", weight: "16 kg" },
  { id: "router1u", name: "1U Edge Router", units: 1, category: "Netzwerk", color: "#0369a1", kind: "network", power: "95 W", weight: "5 kg" },
  { id: "patch48", name: "48-Port Patchpanel", units: 2, category: "Netzwerk", color: "#526171", kind: "network", power: "0 W", weight: "4 kg" },
  { id: "fiberPatch1u", name: "1U Glasfaser Patchpanel", units: 1, category: "Netzwerk", color: "#64748b", kind: "network", power: "0 W", weight: "3 kg" },
  { id: "oobSwitch", name: "1U OOB Management Switch", units: 1, category: "Netzwerk", color: "#115e59", kind: "network", power: "38 W", weight: "4 kg" },
  { id: "torSwitch", name: "1U 25G ToR Switch", units: 1, category: "Netzwerk", color: "#0891b2", kind: "network", power: "260 W", weight: "8 kg" },
  { id: "aggregation4u", name: "4U Aggregation Chassis", units: 4, category: "Netzwerk", color: "#155e75", kind: "network", power: "850 W", weight: "48 kg" },
  { id: "router2u", name: "2U WAN Router", units: 2, category: "Netzwerk", color: "#075985", kind: "network", power: "210 W", weight: "14 kg" },
  { id: "loadBalancer", name: "1U Load Balancer", units: 1, category: "Netzwerk", color: "#0f766e", kind: "network", power: "110 W", weight: "6 kg" },
  { id: "wifiController", name: "1U WLAN Controller", units: 1, category: "Netzwerk", color: "#0d9488", kind: "network", power: "65 W", weight: "5 kg" },
  { id: "firewall", name: "1U Firewall", units: 1, category: "Security", color: "#be123c", kind: "network", power: "70 W", weight: "5 kg" },
  { id: "ids1u", name: "1U IDS Sensor", units: 1, category: "Security", color: "#9f1239", kind: "network", power: "120 W", weight: "7 kg" },
  { id: "waf1u", name: "1U Web Application Firewall", units: 1, category: "Security", color: "#b91c1c", kind: "network", power: "95 W", weight: "6 kg" },
  { id: "vpnGateway", name: "1U VPN Gateway", units: 1, category: "Security", color: "#991b1b", kind: "network", power: "80 W", weight: "5 kg" },
  { id: "siemCollector", name: "2U SIEM Collector", units: 2, category: "Security", color: "#7f1d1d", kind: "server", power: "310 W", weight: "18 kg" },
  { id: "server2u", name: "2U Rackserver", units: 2, category: "Compute", color: "#2563eb", kind: "server", power: "420 W", weight: "18 kg" },
  { id: "server1u", name: "1U Compute Node", units: 1, category: "Compute", color: "#1d4ed8", kind: "server", power: "260 W", weight: "12 kg" },
  { id: "gpu4u", name: "4U GPU Server", units: 4, category: "Compute", color: "#4f46e5", kind: "server", power: "1200 W", weight: "42 kg" },
  { id: "blade6u", name: "6U Blade Chassis", units: 6, category: "Compute", color: "#1e40af", kind: "server", power: "1800 W", weight: "72 kg" },
  { id: "microCluster2u", name: "2U Microserver Cluster", units: 2, category: "Compute", color: "#1e3a8a", kind: "server", power: "520 W", weight: "22 kg" },
  { id: "virtualHost2u", name: "2U Virtualisierungshost", units: 2, category: "Compute", color: "#2563eb", kind: "server", power: "680 W", weight: "24 kg" },
  { id: "database3u", name: "3U Datenbankserver", units: 3, category: "Compute", color: "#3730a3", kind: "server", power: "760 W", weight: "30 kg" },
  { id: "backupServer2u", name: "2U Backup Server", units: 2, category: "Compute", color: "#1d4ed8", kind: "server", power: "390 W", weight: "21 kg" },
  { id: "aiInference2u", name: "2U AI Inference Node", units: 2, category: "Compute", color: "#4338ca", kind: "server", power: "900 W", weight: "28 kg" },
  { id: "storage4u", name: "4U Storage Shelf", units: 4, category: "Storage", color: "#7c3aed", kind: "storage", power: "580 W", weight: "34 kg" },
  { id: "nas2u", name: "2U NAS Appliance", units: 2, category: "Storage", color: "#6d28d9", kind: "storage", power: "280 W", weight: "20 kg" },
  { id: "tape2u", name: "2U Tape Library", units: 2, category: "Storage", color: "#5b21b6", kind: "storage", power: "160 W", weight: "24 kg" },
  { id: "jbod4u", name: "4U JBOD Disk Shelf", units: 4, category: "Storage", color: "#7e22ce", kind: "storage", power: "640 W", weight: "42 kg" },
  { id: "sanController2u", name: "2U SAN Controller", units: 2, category: "Storage", color: "#6d28d9", kind: "storage", power: "360 W", weight: "22 kg" },
  { id: "nvmeArray2u", name: "2U NVMe Flash Array", units: 2, category: "Storage", color: "#8b5cf6", kind: "storage", power: "720 W", weight: "26 kg" },
  { id: "backupAppliance3u", name: "3U Backup Appliance", units: 3, category: "Storage", color: "#581c87", kind: "storage", power: "420 W", weight: "32 kg" },
  { id: "ups3u", name: "3U USV", units: 3, category: "Strom", color: "#334155", kind: "server", power: "1500 VA", weight: "38 kg" },
  { id: "ups5u", name: "5U Online-USV", units: 5, category: "Strom", color: "#1f2937", kind: "server", power: "3000 VA", weight: "68 kg" },
  { id: "pdu1u", name: "1U PDU", units: 1, category: "Strom", color: "#ca8a04", kind: "network", power: "16 A", weight: "3 kg" },
  { id: "pdu0u", name: "0U Vertikal-PDU", units: 1, category: "Strom", color: "#a16207", kind: "network", power: "32 A", weight: "5 kg" },
  { id: "meteredPdu1u", name: "1U Metered PDU", units: 1, category: "Strom", color: "#b45309", kind: "network", power: "24 A", weight: "4 kg" },
  { id: "ats1u", name: "1U Automatic Transfer Switch", units: 1, category: "Strom", color: "#92400e", kind: "network", power: "16 A", weight: "7 kg" },
  { id: "dcRectifier2u", name: "2U DC Gleichrichter", units: 2, category: "Strom", color: "#78350f", kind: "server", power: "2000 VA", weight: "24 kg" },
  { id: "cable1u", name: "1U Kabelmanager", units: 1, category: "Zubehör", color: "#64748b", kind: "network", power: "0 W", weight: "1 kg" },
  { id: "kvm1u", name: "1U KVM-Konsole", units: 1, category: "Zubehör", color: "#52525b", kind: "server", power: "35 W", weight: "8 kg" },
  { id: "shelf1u", name: "1U Fachboden", units: 1, category: "Zubehör", color: "#6b7280", kind: "blank", power: "0 W", weight: "3 kg" },
  { id: "drawer2u", name: "2U Rackschublade", units: 2, category: "Zubehör", color: "#4b5563", kind: "blank", power: "0 W", weight: "7 kg" },
  { id: "consoleDrawer1u", name: "1U Monitor-Schublade", units: 1, category: "Zubehör", color: "#52525b", kind: "server", power: "45 W", weight: "11 kg" },
  { id: "brushPanel1u", name: "1U Bürstenleiste", units: 1, category: "Zubehör", color: "#64748b", kind: "network", power: "0 W", weight: "1 kg" },
  { id: "fanTray1u", name: "1U Lüftereinschub", units: 1, category: "Luftführung", color: "#0f172a", kind: "server", power: "90 W", weight: "6 kg" },
  { id: "ventPanel1u", name: "1U Lochblende", units: 1, category: "Luftführung", color: "#94a3b8", kind: "blank", power: "0 W", weight: "1 kg" },
  { id: "blank1u", name: "1U Blindblende", units: 1, category: "Luftführung", color: "#a1aebc", kind: "blank", power: "0 W", weight: "1 kg" },
  { id: "blank2u", name: "2U Blindblende", units: 2, category: "Luftführung", color: "#94a3b8", kind: "blank", power: "0 W", weight: "1 kg" }
];

const inventoryCategoryOrder = ["Compute", "Storage", "Netzwerk", "Security", "Strom", "Zubehör", "Luftführung"];

const partDescriptions = {
  patch: "Passives 24-Port-Patchpanel zum Auflegen und Rangieren strukturierter Kupferverkabelung.",
  switch: "Kompakter Access-Switch für Standard-Ethernet-Verbindungen und kurze Uplinks.",
  switch48: "Dichter PoE-Access-Switch für viele Clients, Access Points oder Kameras.",
  coreSwitch2u: "Redundanter Core-/Aggregation-Switch mit hoher Glasfaser-Uplink-Kapazität.",
  router1u: "Edge-Router für WAN-, Provider- oder Standortkopplungen am Rackrand.",
  patch48: "Dichtes Patchpanel für größere Kupferverteilungen mit 48 Anschlüssen.",
  fiberPatch1u: "Glasfaser-Patchpanel für SFP-/SFP+-Uplinks und strukturierte LWL-Rangierung.",
  oobSwitch: "Separater Management-Switch für iDRAC, iLO, Konsolen und Out-of-Band-Zugriffe.",
  torSwitch: "Top-of-Rack-Switch für 25G Serveranbindungen und schnelle Glasfaser-Uplinks.",
  aggregation4u: "Modulares Aggregation-Chassis für viele Uplinks und redundante Netzwerkkarten.",
  router2u: "Leistungsfähiger WAN-Router für mehrere Provider, VPNs und Standortverbindungen.",
  loadBalancer: "Load Balancer für verteilte Applikationen, Health-Checks und Service-Failover.",
  wifiController: "Controller für zentral verwaltete WLAN Access Points und Campus-Netze.",
  firewall: "Security-Appliance zur Segmentierung, Filterung und Absicherung des Datenverkehrs.",
  ids1u: "IDS-Sensor zur Überwachung von Netzwerkverkehr und Erkennung verdächtiger Muster.",
  waf1u: "Web Application Firewall zum Schutz von HTTP-/HTTPS-Anwendungen.",
  vpnGateway: "VPN-Gateway für verschlüsselte Remote- und Standortzugriffe.",
  siemCollector: "Log- und Event-Collector für Security-Monitoring und forensische Analyse.",
  server2u: "Allgemeiner Rackserver mit mehr Platz für Laufwerke, Erweiterungskarten und Kühlung.",
  server1u: "Flacher Compute-Knoten für dichte Virtualisierungs- oder Applikationsumgebungen.",
  gpu4u: "Leistungsstarker GPU-Server für KI, Rendering oder rechenintensive Workloads.",
  blade6u: "Blade-Chassis für mehrere Compute-Module mit hoher Leistungs- und Kühlanforderung.",
  microCluster2u: "Kompakter Microserver-Verbund für viele kleine Dienste oder Edge-Workloads.",
  virtualHost2u: "Virtualisierungshost mit hohem RAM- und CPU-Budget für mehrere virtuelle Maschinen.",
  database3u: "Datenbankserver mit stärkerer Kühlung, schnellen Laufwerken und redundanter Anbindung.",
  backupServer2u: "Server für Backup-Jobs, Replikation und lokale Wiederherstellungspunkte.",
  aiInference2u: "Beschleunigter Inference-Knoten für KI-Auswertung mit moderater GPU-Dichte.",
  storage4u: "Großes Storage-Shelf für viele Laufwerke und hohe lokale Speicherkapazität.",
  nas2u: "NAS-System für Dateiablage, Backups und gemeinsam genutzten Netzwerkspeicher.",
  tape2u: "Tape Library für Archivierung und Offline-Backup-Strategien.",
  jbod4u: "Erweiterungsgehäuse für viele Festplatten ohne eigene Storage-Controller-Logik.",
  sanController2u: "SAN-Controller für blockbasierte Speicherbereitstellung und redundante Pfade.",
  nvmeArray2u: "Schnelles Flash-Array für Datenbanken, Virtualisierung und latenzarme Workloads.",
  backupAppliance3u: "Dedizierte Backup-Appliance mit integriertem Speicher und Deduplizierung.",
  ups3u: "Rack-USV zur Überbrückung kurzer Stromausfälle und zur Versorgung kritischer Geräte.",
  ups5u: "Größere Online-USV mit höherer Leistungsreserve für mehrere Verbraucher.",
  pdu1u: "Horizontale Stromverteilung für Verbraucher im Rack mit 16A-Budget.",
  pdu0u: "Vertikale PDU mit hoher Anschlusszahl und 32A-Budget für dichte Racks.",
  meteredPdu1u: "Messfähige PDU mit höherem Strombudget und besserer Lastkontrolle.",
  ats1u: "Automatic Transfer Switch zur Umschaltung zwischen zwei Stromquellen.",
  dcRectifier2u: "DC-Gleichrichtermodul für Spezialumgebungen mit zentraler Gleichstromversorgung.",
  cable1u: "Kabelmanager zur sauberen Führung von Patch- und Stromkabeln.",
  kvm1u: "Ausziehbare KVM-Konsole für lokale Wartung direkt am Rack.",
  shelf1u: "Fachboden für kleine Geräte, die nicht direkt rackmontierbar sind.",
  drawer2u: "Rackschublade für Werkzeug, Adapter, Ersatzkabel oder Dokumentation.",
  consoleDrawer1u: "Ausziehbare Monitor- und Tastatur-Schublade für lokale Administration.",
  brushPanel1u: "Bürstenleiste zur sauberen Kabeldurchführung zwischen Rackbereichen.",
  fanTray1u: "Lüftereinschub zur zusätzlichen Luftbewegung bei wärmeren Racks.",
  ventPanel1u: "Lochblende zur Luftführung vor freien Bereichen ohne komplette Abschottung.",
  blank1u: "Einzelne Blindblende zur Luftführung und zum Schließen kleiner Lücken.",
  blank2u: "Blindblende zur Luftführung und zum Verschließen ungenutzter Höheneinheiten."
};

const partMetrics = {
  patch: { watts: 0, weightKg: 2, networkPorts: 24, fiberPorts: 0, powerPorts: 0, powerRole: "passive" },
  switch: { watts: 45, weightKg: 4, networkPorts: 24, fiberPorts: 4, powerPorts: 1, powerRole: "load" },
  switch48: { watts: 180, weightKg: 6, networkPorts: 48, fiberPorts: 4, powerPorts: 2, powerRole: "load" },
  coreSwitch2u: { watts: 320, weightKg: 16, networkPorts: 24, fiberPorts: 16, powerPorts: 2, powerRole: "load" },
  router1u: { watts: 95, weightKg: 5, networkPorts: 8, fiberPorts: 4, powerPorts: 1, powerRole: "load" },
  patch48: { watts: 0, weightKg: 4, networkPorts: 48, fiberPorts: 0, powerPorts: 0, powerRole: "passive" },
  fiberPatch1u: { watts: 0, weightKg: 3, networkPorts: 0, fiberPorts: 24, powerPorts: 0, powerRole: "passive" },
  oobSwitch: { watts: 38, weightKg: 4, networkPorts: 24, fiberPorts: 2, powerPorts: 1, powerRole: "load" },
  torSwitch: { watts: 260, weightKg: 8, networkPorts: 32, fiberPorts: 8, powerPorts: 2, powerRole: "load" },
  aggregation4u: { watts: 850, weightKg: 48, networkPorts: 48, fiberPorts: 32, powerPorts: 4, powerRole: "load" },
  router2u: { watts: 210, weightKg: 14, networkPorts: 12, fiberPorts: 8, powerPorts: 2, powerRole: "load" },
  loadBalancer: { watts: 110, weightKg: 6, networkPorts: 8, fiberPorts: 4, powerPorts: 1, powerRole: "load" },
  wifiController: { watts: 65, weightKg: 5, networkPorts: 6, fiberPorts: 2, powerPorts: 1, powerRole: "load" },
  firewall: { watts: 70, weightKg: 5, networkPorts: 8, fiberPorts: 2, powerPorts: 1, powerRole: "load" },
  ids1u: { watts: 120, weightKg: 7, networkPorts: 6, fiberPorts: 2, powerPorts: 1, powerRole: "load" },
  waf1u: { watts: 95, weightKg: 6, networkPorts: 8, fiberPorts: 2, powerPorts: 1, powerRole: "load" },
  vpnGateway: { watts: 80, weightKg: 5, networkPorts: 6, fiberPorts: 2, powerPorts: 1, powerRole: "load" },
  siemCollector: { watts: 310, weightKg: 18, networkPorts: 4, fiberPorts: 2, powerPorts: 2, powerRole: "load" },
  server2u: { watts: 420, weightKg: 18, networkPorts: 4, fiberPorts: 2, powerPorts: 2, powerRole: "load" },
  server1u: { watts: 260, weightKg: 12, networkPorts: 2, fiberPorts: 2, powerPorts: 1, powerRole: "load" },
  gpu4u: { watts: 1200, weightKg: 42, networkPorts: 4, fiberPorts: 4, powerPorts: 2, powerRole: "load" },
  blade6u: { watts: 1800, weightKg: 72, networkPorts: 8, fiberPorts: 8, powerPorts: 4, powerRole: "load" },
  microCluster2u: { watts: 520, weightKg: 22, networkPorts: 8, fiberPorts: 2, powerPorts: 2, powerRole: "load" },
  virtualHost2u: { watts: 680, weightKg: 24, networkPorts: 6, fiberPorts: 4, powerPorts: 2, powerRole: "load" },
  database3u: { watts: 760, weightKg: 30, networkPorts: 4, fiberPorts: 4, powerPorts: 2, powerRole: "load" },
  backupServer2u: { watts: 390, weightKg: 21, networkPorts: 4, fiberPorts: 2, powerPorts: 2, powerRole: "load" },
  aiInference2u: { watts: 900, weightKg: 28, networkPorts: 4, fiberPorts: 4, powerPorts: 2, powerRole: "load" },
  storage4u: { watts: 580, weightKg: 34, networkPorts: 2, fiberPorts: 4, powerPorts: 2, powerRole: "load" },
  nas2u: { watts: 280, weightKg: 20, networkPorts: 4, fiberPorts: 2, powerPorts: 1, powerRole: "load" },
  tape2u: { watts: 160, weightKg: 24, networkPorts: 2, fiberPorts: 1, powerPorts: 1, powerRole: "load" },
  jbod4u: { watts: 640, weightKg: 42, networkPorts: 0, fiberPorts: 4, powerPorts: 2, powerRole: "load" },
  sanController2u: { watts: 360, weightKg: 22, networkPorts: 4, fiberPorts: 8, powerPorts: 2, powerRole: "load" },
  nvmeArray2u: { watts: 720, weightKg: 26, networkPorts: 4, fiberPorts: 8, powerPorts: 2, powerRole: "load" },
  backupAppliance3u: { watts: 420, weightKg: 32, networkPorts: 4, fiberPorts: 2, powerPorts: 2, powerRole: "load" },
  ups3u: { watts: 0, weightKg: 38, upsVa: 1500, powerPorts: 6, powerRole: "source" },
  ups5u: { watts: 0, weightKg: 68, upsVa: 3000, powerPorts: 8, powerRole: "source" },
  pdu1u: { watts: 0, weightKg: 3, pduAmps: 16, powerPorts: 12, powerRole: "distribution" },
  pdu0u: { watts: 0, weightKg: 5, pduAmps: 32, powerPorts: 24, powerRole: "distribution" },
  meteredPdu1u: { watts: 0, weightKg: 4, pduAmps: 24, powerPorts: 16, powerRole: "distribution" },
  ats1u: { watts: 0, weightKg: 7, pduAmps: 16, powerPorts: 8, powerRole: "distribution" },
  dcRectifier2u: { watts: 0, weightKg: 24, upsVa: 2000, powerPorts: 10, powerRole: "source" },
  cable1u: { watts: 0, weightKg: 1, powerPorts: 0, powerRole: "passive" },
  kvm1u: { watts: 35, weightKg: 8, networkPorts: 1, fiberPorts: 0, powerPorts: 1, powerRole: "load" },
  shelf1u: { watts: 0, weightKg: 3, powerPorts: 0, powerRole: "passive" },
  drawer2u: { watts: 0, weightKg: 7, powerPorts: 0, powerRole: "passive" },
  consoleDrawer1u: { watts: 45, weightKg: 11, networkPorts: 1, fiberPorts: 0, powerPorts: 1, powerRole: "load" },
  brushPanel1u: { watts: 0, weightKg: 1, powerPorts: 0, powerRole: "passive" },
  fanTray1u: { watts: 90, weightKg: 6, powerPorts: 1, powerRole: "load" },
  ventPanel1u: { watts: 0, weightKg: 1, powerPorts: 0, powerRole: "passive" },
  blank1u: { watts: 0, weightKg: 1, powerPorts: 0, powerRole: "passive" },
  blank2u: { watts: 0, weightKg: 1, powerPorts: 0, powerRole: "passive" }
};

const cableTypes = {
  ethernet: { label: "Ethernet", className: "cable--ethernet" },
  fiber: { label: "Glasfaser", className: "cable--fiber" },
  power: { label: "Strom", className: "cable--power" }
};

const state = {
  rack: rackSizes[4],
  view: "front",
  zoom: 1,
  simulation: {
    running: false,
    tick: 0,
    startedAt: null,
    blockReason: ""
  },
  cableMode: false,
  cableType: "ethernet",
  cableDraftFrom: null,
  cableMessage: "",
  highlightedCableId: null,
  cables: [],
  placed: [],
  selectedId: null,
  selectedInventoryPartId: null,
  draggingPartId: null,
  draggingItemId: null,
  dropHandled: false,
  dragOverUnit: null,
  history: []
};

const rackSizeSelect = document.querySelector("#rackSize");
const inventory = document.querySelector("#inventory");
const rackFrame = document.querySelector("#rackFrame");
const rackGrid = document.querySelector("#rackGrid");
const rackName = document.querySelector("#rackName");
const rackDescription = document.querySelector("#rackDescription");
const usedUnits = document.querySelector("#usedUnits");
const freeUnits = document.querySelector("#freeUnits");
const fillPercent = document.querySelector("#fillPercent");
const fillMeter = document.querySelector("#fillMeter");
const details = document.querySelector("#details");
const frontView = document.querySelector("#frontView");
const rearView = document.querySelector("#rearView");
const viewLabel = document.querySelector("#viewLabel");
const undoBtn = document.querySelector("#undoBtn");
const clearBtn = document.querySelector("#clearBtn");
const partCount = document.querySelector("#partCount");
const collapseInventoryBtn = document.querySelector("#collapseInventoryBtn");
const rackZoomLayer = document.querySelector("#rackZoomLayer");
const zoomInBtn = document.querySelector("#zoomInBtn");
const zoomOutBtn = document.querySelector("#zoomOutBtn");
const zoomResetBtn = document.querySelector("#zoomResetBtn");
const cableLayer = document.querySelector("#cableLayer");
const cableModeBtn = document.querySelector("#cableModeBtn");
const cableControls = document.querySelector("#cableControls");
const cableTypeSelect = document.querySelector("#cableType");
const clearCablesBtn = document.querySelector("#clearCablesBtn");
const cableMessage = document.querySelector("#cableMessage");
const cableList = document.querySelector("#cableList");
const simulationBtn = document.querySelector("#simulationBtn");
const simulationStatusLabel = document.querySelector("#simulationStatusLabel");
const simulationContent = document.querySelector("#simulationContent");
const rackInfoContent = document.querySelector("#rackInfoContent");
let simulationTimer = null;

const zoomConfig = {
  min: 0.6,
  max: 1.6,
  step: 0.1
};

function init() {
  renderRackSizeOptions();
  renderInventory();
  bindControls();
  render();
}

function renderRackSizeOptions() {
  rackSizeSelect.innerHTML = rackSizes
    .map((rack) => `<option value="${rack.id}" ${rack.id === state.rack.id ? "selected" : ""}>${rack.name} (${rack.units}U)</option>`)
    .join("");
}

function renderInventory() {
  partCount.textContent = `${parts.length} Teile`;
  inventory.innerHTML = inventoryCategoryOrder
    .map((category) => {
      const categoryParts = parts.filter((part) => part.category === category);
      if (!categoryParts.length) return "";
      return `
        <details class="inventory-group">
          <summary>
            <span>${category}</span>
            <b>${categoryParts.length}</b>
          </summary>
          <div class="inventory-group__items">
            ${categoryParts.map((part) => `
              <article class="inventory-item" draggable="true" data-part-id="${part.id}" tabindex="0" aria-label="${part.name}">
                <span class="part-preview" style="--part: ${part.color}"></span>
                <span>
                  <h3>${part.name}</h3>
                  <p>${part.category} · ${part.power}</p>
                </span>
                <span class="unit-badge">${part.units}U</span>
              </article>
            `).join("")}
          </div>
        </details>
      `;
    })
    .join("");

  inventory.querySelectorAll(".inventory-item").forEach((item) => {
    item.addEventListener("dragstart", (event) => {
      state.draggingPartId = item.dataset.partId;
      state.draggingItemId = null;
      state.selectedInventoryPartId = null;
      state.dropHandled = false;
      event.dataTransfer.effectAllowed = "copy";
      event.dataTransfer.setData("text/plain", `part:${item.dataset.partId}`);
    });

    item.addEventListener("dragend", () => {
      state.draggingPartId = null;
      state.draggingItemId = null;
      state.dropHandled = false;
      state.dragOverUnit = null;
      renderRackRows();
    });

    item.addEventListener("click", () => {
      const part = getPart(item.dataset.partId);
      selectInventoryPart(part);
    });
  });
}

function bindControls() {
  collapseInventoryBtn.addEventListener("click", () => {
    inventory.querySelectorAll(".inventory-group[open]").forEach((group) => {
      group.open = false;
    });
  });

  document.addEventListener("dragover", (event) => {
    if (state.draggingItemId) event.preventDefault();
  });

  document.addEventListener("drop", (event) => {
    if (!state.draggingItemId || state.dropHandled) return;
    event.preventDefault();
    if (!rackFrame.contains(event.target)) {
      removePlacedItem(state.draggingItemId);
    }
  });

  rackGrid.addEventListener("dragleave", (event) => {
    if (!rackGrid.contains(event.relatedTarget)) {
      state.dragOverUnit = null;
      markDropTargets();
    }
  });

  rackSizeSelect.addEventListener("change", () => {
    const nextRack = rackSizes.find((rack) => rack.id === rackSizeSelect.value);
    if (!nextRack) return;
    pushHistory();
    state.rack = nextRack;
    state.placed = state.placed.filter((item) => item.startUnit + item.units - 1 <= nextRack.units);
    removeDanglingCables();
    state.selectedId = null;
    state.selectedInventoryPartId = null;
    state.cableDraftFrom = null;
    render();
  });

  frontView.addEventListener("click", () => setView("front"));
  rearView.addEventListener("click", () => setView("rear"));
  zoomInBtn.addEventListener("click", () => setZoom(state.zoom + zoomConfig.step));
  zoomOutBtn.addEventListener("click", () => setZoom(state.zoom - zoomConfig.step));
  zoomResetBtn.addEventListener("click", () => setZoom(1));
  cableModeBtn.addEventListener("click", () => {
    state.cableMode = !state.cableMode;
    state.cableDraftFrom = null;
    state.highlightedCableId = null;
    state.cableMessage = state.cableMode ? "Erstes Gerät für eine Verbindung anklicken." : "";
    updateCableUi();
    renderRackRows();
  });
  cableTypeSelect.addEventListener("change", () => {
    state.cableType = cableTypeSelect.value;
    state.cableDraftFrom = null;
    state.cableMessage = "Erstes Gerät für eine Verbindung anklicken.";
    updateCableUi();
    renderRackRows();
  });
  clearCablesBtn.addEventListener("click", () => {
    if (!state.cables.length) return;
    pushHistory();
    state.cables = [];
    state.cableDraftFrom = null;
    state.cableMessage = "";
    render();
  });
  simulationBtn.addEventListener("click", toggleSimulation);
  undoBtn.addEventListener("click", () => {
    const previous = state.history.pop();
    if (!previous) return;
    state.rack = rackSizes.find((rack) => rack.id === previous.rackId) || state.rack;
    state.placed = previous.placed;
    state.cables = previous.cables || [];
    state.selectedId = previous.selectedId;
    state.selectedInventoryPartId = previous.selectedInventoryPartId || null;
    state.cableDraftFrom = null;
    rackSizeSelect.value = state.rack.id;
    render();
  });

  clearBtn.addEventListener("click", () => {
    if (!state.placed.length) return;
    pushHistory();
    state.placed = [];
    state.cables = [];
    state.selectedId = null;
    state.selectedInventoryPartId = null;
    state.cableDraftFrom = null;
    render();
  });
}

function setView(view) {
  state.view = view;
  frontView.classList.toggle("is-active", view === "front");
  rearView.classList.toggle("is-active", view === "rear");
  frontView.setAttribute("aria-selected", String(view === "front"));
  rearView.setAttribute("aria-selected", String(view === "rear"));
  viewLabel.textContent = view === "front" ? "Front" : "Rückseite";
  state.cableDraftFrom = null;
  renderRackRows();
  renderDetails();
  updateCableUi();
}

function render() {
  rackName.textContent = state.rack.name;
  rackDescription.textContent = `${state.rack.example} · 19 Zoll · Tiefe ${state.rack.depth}`;
  document.documentElement.style.setProperty("--slot-height", getSlotHeight(state.rack.units));
  renderRackRows();
  renderStats();
  renderDetails();
  updateZoom();
  updateCableUi();
  updateSimulationUi();
  renderRackInfo();
  renderSimulationPanel();
}

function getSlotHeight(units) {
  if (units <= 12) return "48px";
  if (units <= 24) return "36px";
  if (units <= 42) return "27px";
  return "25px";
}

function setZoom(value) {
  state.zoom = clamp(Math.round(value * 10) / 10, zoomConfig.min, zoomConfig.max);
  updateZoom();
}

function updateZoom() {
  const percent = Math.round(state.zoom * 100);
  rackZoomLayer.style.zoom = String(state.zoom);
  zoomResetBtn.textContent = `${percent}%`;
  zoomOutBtn.disabled = state.zoom <= zoomConfig.min;
  zoomInBtn.disabled = state.zoom >= zoomConfig.max;
  renderCableLayer();
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function renderRackRows() {
  const rows = [];
  for (let unit = state.rack.units; unit >= 1; unit -= 1) {
    const dropClass = getDropClass(unit);
    rows.push(`
      <div class="rack-row${dropClass}" data-unit="${unit}">
        <div class="rack-u">U${unit}</div>
        <div class="rack-cell"></div>
      </div>
    `);
  }
  rackGrid.innerHTML = rows.join("");

  rackGrid.querySelectorAll(".rack-row").forEach((row) => {
    row.addEventListener("dragover", (event) => {
      event.preventDefault();
      state.dragOverUnit = Number(row.dataset.unit);
      markDropTargets();
    });

    row.addEventListener("drop", (event) => {
      event.preventDefault();
      event.stopPropagation();
      handleRackDrop(event.dataTransfer.getData("text/plain"), Number(row.dataset.unit));
    });
  });

  renderEquipment();
  renderCableLayer();
}

function renderEquipment() {
  state.placed.forEach((item) => {
    const part = getPart(item.partId);
    if (!part) return;
    const topUnit = item.startUnit + item.units - 1;
    const topRow = rackGrid.querySelector(`[data-unit="${topUnit}"]`);
    if (!topRow) return;

    const element = document.createElement("button");
    element.type = "button";
    element.draggable = !state.cableMode;
    element.className = [
      "equipment",
      `equipment--${part.kind}`,
      state.view === "rear" ? "equipment--rear" : "",
      state.cableMode ? "is-cable-mode" : "",
      item.id === state.cableDraftFrom ? "is-cable-source" : "",
      item.id === state.draggingItemId ? "is-being-moved" : "",
      item.id === state.selectedId ? "is-selected" : ""
    ].filter(Boolean).join(" ");
    element.style.setProperty("--part", part.color);
    element.style.height = `calc(var(--slot-height) * ${item.units} - 1px)`;
    element.dataset.itemId = item.id;
    element.innerHTML = `
      <span class="equipment__label">
        <span class="equipment__name">${state.view === "rear" ? rearName(part) : part.name}</span>
      </span>
      ${deviceFace(part, state.view)}
      <span class="equipment__meta">${part.units}U</span>
    `;
    element.addEventListener("dragstart", (event) => {
      if (state.cableMode) {
        event.preventDefault();
        return;
      }
      state.draggingItemId = item.id;
      state.draggingPartId = item.partId;
      state.dropHandled = false;
      state.selectedId = item.id;
      state.selectedInventoryPartId = null;
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", `item:${item.id}`);
      window.setTimeout(() => renderRackRows(), 0);
    });
    element.addEventListener("dragend", () => {
      state.draggingItemId = null;
      state.draggingPartId = null;
      state.dropHandled = false;
      state.dragOverUnit = null;
      renderRackRows();
    });
    element.addEventListener("click", () => {
      if (state.cableMode) {
        handleCableEndpoint(item.id);
        return;
      }
      state.selectedId = item.id;
      state.selectedInventoryPartId = null;
      renderRackRows();
      renderDetails();
    });
    topRow.appendChild(element);
  });
}

function handleRackDrop(payload, topUnit) {
  state.dropHandled = true;
  if (payload?.startsWith("item:")) {
    movePlacedItem(payload.slice(5), topUnit);
    return;
  }

  const partId = payload?.startsWith("part:") ? payload.slice(5) : state.draggingPartId;
  placePart(partId, topUnit);
}

function handleCableEndpoint(itemId) {
  if (!state.cableDraftFrom) {
    state.cableDraftFrom = itemId;
    state.selectedId = itemId;
    state.selectedInventoryPartId = null;
    state.cableMessage = "Zielgerät anklicken.";
    renderRackRows();
    renderDetails();
    updateCableUi();
    return;
  }

  if (state.cableDraftFrom === itemId) {
    state.cableDraftFrom = null;
    state.cableMessage = "Auswahl aufgehoben.";
    renderRackRows();
    updateCableUi();
    return;
  }

  const validation = validateCableConnection(state.cableDraftFrom, itemId, state.cableType);
  if (!validation.ok) {
    state.cableDraftFrom = null;
    state.cableMessage = validation.message;
    renderRackRows();
    updateCableUi();
    return;
  }

  pushHistory();
  state.cables.push({
    id: `cable-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    type: state.cableType,
    from: state.cableDraftFrom,
    to: itemId,
    side: state.view
  });
  state.cableDraftFrom = null;
  state.cableMessage = `${cableTypes[state.cableType].label} verbunden.`;
  state.selectedId = itemId;
  state.selectedInventoryPartId = null;
  render();
}

function renderCableLayer() {
  if (!cableLayer) return;
  cableLayer.classList.toggle("is-simulating", state.simulation.running);
  cableLayer.classList.toggle("has-highlighted-cable", Boolean(state.highlightedCableId));
  if (!state.cableMode) {
    cableLayer.innerHTML = "";
    return;
  }
  const width = rackFrame.offsetWidth;
  const height = rackFrame.offsetHeight;
  cableLayer.setAttribute("viewBox", `0 0 ${width} ${height}`);
  cableLayer.innerHTML = state.cables
    .filter((cable) => cable.side === state.view && getPlaced(cable.from) && getPlaced(cable.to))
    .map((cable, index) => {
      const from = getCableAnchor(cable.from, "from", index, cable.type);
      const to = getCableAnchor(cable.to, "to", index, cable.type);
      if (!from || !to) return "";
      const isPower = cable.type === "power";
      const laneBase = isPower ? width - 24 : 24;
      const lane = laneBase + (isPower ? -1 : 1) * ((index % 6) * 5);
      const pull = isPower ? 30 : 24;
      const path = `M ${from.x} ${from.y} C ${from.x + (isPower ? pull : -pull)} ${from.y}, ${lane} ${from.y}, ${lane} ${from.y} L ${lane} ${to.y} C ${lane} ${to.y}, ${to.x + (isPower ? pull : -pull)} ${to.y}, ${to.x} ${to.y}`;
      const cableType = cableTypes[cable.type] || cableTypes.ethernet;
      const highlightClass = cable.id === state.highlightedCableId ? " is-highlighted" : "";
      return `
        <g class="cable-run ${cableType.className}${highlightClass}">
          <path class="cable-shadow" d="${path}"></path>
          <path class="cable-path" d="${path}"></path>
          <path class="cable-highlight" d="${path}"></path>
          <circle class="cable-end" cx="${from.x}" cy="${from.y}" r="${isPower ? 4.2 : 3.2}"></circle>
          <circle class="cable-end" cx="${to.x}" cy="${to.y}" r="${isPower ? 4.2 : 3.2}"></circle>
        </g>
      `;
    })
    .join("");
}

function getCableAnchor(itemId, role, index, type) {
  const element = rackGrid.querySelector(`[data-item-id="${itemId}"]`);
  if (!element) return null;
  const frameRect = rackFrame.getBoundingClientRect();
  const elementRect = element.getBoundingClientRect();
  const zoom = state.zoom || 1;
  const left = (elementRect.left - frameRect.left) / zoom;
  const top = (elementRect.top - frameRect.top) / zoom;
  const width = elementRect.width / zoom;
  const height = elementRect.height / zoom;
  const offset = ((index % 5) - 2) * 3;
  const isPower = type === "power";
  const isFiber = type === "fiber";
  const x = isPower ? left + width - 18 : left + (isFiber ? 24 : 18);
  return { x, y: top + height / 2 + offset };
}

function updateCableUi() {
  cableModeBtn.classList.toggle("is-active", state.cableMode);
  cableModeBtn.setAttribute("aria-pressed", String(state.cableMode));
  rackFrame.classList.toggle("is-cable-view", state.cableMode);
  cableControls.classList.toggle("is-active", state.cableMode);
  cableTypeSelect.value = state.cableType;
  clearCablesBtn.disabled = state.cables.length === 0;
  cableMessage.textContent = state.cableMessage;
  renderCableList();
}

function renderCableList() {
  if (!cableList) return;
  if (!state.cables.length) {
    cableList.innerHTML = `<div class="cable-empty">Keine Kabel gelegt.</div>`;
    return;
  }

  cableList.innerHTML = state.cables.map((cable) => {
    const from = getPlaced(cable.from);
    const to = getPlaced(cable.to);
    const fromPart = from ? getPart(from.partId) : null;
    const toPart = to ? getPart(to.partId) : null;
    const cableType = cableTypes[cable.type] || cableTypes.ethernet;
    return `
      <div class="cable-list__item ${cable.id === state.highlightedCableId ? "is-highlighted" : ""}" data-cable-id="${cable.id}">
        <span class="cable-swatch ${cableType.className}"></span>
        <span>${cableType.label}: ${fromPart?.name || "?"} → ${toPart?.name || "?"}</span>
        <button class="mini-icon-button" type="button" data-remove-cable="${cable.id}" title="Kabel entfernen" aria-label="Kabel entfernen">
          <span class="icon icon-minus"></span>
        </button>
      </div>
    `;
  }).join("");

  cableList.querySelectorAll("[data-remove-cable]").forEach((button) => {
    button.addEventListener("click", () => removeCable(button.dataset.removeCable));
  });
  cableList.querySelectorAll("[data-cable-id]").forEach((item) => {
    item.addEventListener("mouseenter", () => {
      state.highlightedCableId = item.dataset.cableId;
      item.classList.add("is-highlighted");
      renderCableLayer();
    });
    item.addEventListener("mouseleave", () => {
      state.highlightedCableId = null;
      item.classList.remove("is-highlighted");
      renderCableLayer();
    });
  });
}

function removeCable(cableId) {
  pushHistory();
  state.cables = state.cables.filter((cable) => cable.id !== cableId);
  state.cableMessage = "Kabel entfernt.";
  render();
}

function validateCableConnection(fromId, toId, type) {
  if (fromId === toId) return { ok: false, message: "Ein Gerät kann nicht mit sich selbst verbunden werden." };
  const from = getPlaced(fromId);
  const to = getPlaced(toId);
  if (!from || !to) return { ok: false, message: "Eines der Geräte existiert nicht mehr." };

  const duplicate = state.cables.some((cable) =>
    cable.type === type &&
    ((cable.from === fromId && cable.to === toId) || (cable.from === toId && cable.to === fromId))
  );
  if (duplicate) return { ok: false, message: "Diese Verbindung existiert bereits." };

  const fromLimit = getCableLimit(from, type);
  const toLimit = getCableLimit(to, type);
  if (fromLimit <= 0 || toLimit <= 0) return { ok: false, message: "Mindestens eines der Geräte hat dafür keinen Anschluss." };
  if (getCableUse(from.id, type) >= fromLimit) return { ok: false, message: `${from.name} hat keinen freien Anschluss für diesen Kabeltyp.` };
  if (getCableUse(to.id, type) >= toLimit) return { ok: false, message: `${to.name} hat keinen freien Anschluss für diesen Kabeltyp.` };

  if (type === "power") {
    const fromRole = getPowerRole(from);
    const toRole = getPowerRole(to);
    const hasDistributor = [fromRole, toRole].some((role) => role === "source" || role === "distribution");
    const bothLoads = fromRole === "load" && toRole === "load";
    if (!hasDistributor || bothLoads) return { ok: false, message: "Stromkabel müssen von USV/PDU zu einem Verbraucher führen." };
  }

  return { ok: true, message: "" };
}

function getCableLimit(item, type) {
  const metrics = partMetrics[item.partId] || {};
  if (type === "ethernet") return metrics.networkPorts || 0;
  if (type === "fiber") return metrics.fiberPorts || 0;
  if (type === "power") return metrics.powerPorts || 0;
  return 0;
}

function getCableUse(itemId, type) {
  return state.cables.filter((cable) => cable.type === type && (cable.from === itemId || cable.to === itemId)).length;
}

function getPowerRole(item) {
  return (partMetrics[item.partId] || {}).powerRole || "passive";
}

function toggleSimulation() {
  if (state.simulation.running) {
    stopSimulation();
  } else {
    startSimulation();
  }
}

function startSimulation() {
  const metrics = calculateRackMetrics();
  const readiness = validateSimulationReadiness(metrics);
  if (!readiness.ok) {
    state.simulation.running = false;
    state.simulation.blockReason = readiness.message;
    updateSimulationUi();
    renderDetails();
    renderRackInfo();
    renderSimulationPanel();
    renderCableLayer();
    return;
  }

  state.simulation.running = true;
  state.simulation.blockReason = "";
  state.simulation.startedAt = Date.now();
  if (simulationTimer) window.clearInterval(simulationTimer);
  simulationTimer = window.setInterval(() => {
    state.simulation.tick += 1;
    renderDetails();
    renderRackInfo();
    renderSimulationPanel();
    renderCableLayer();
  }, 1000);
  updateSimulationUi();
  renderDetails();
  renderRackInfo();
  renderSimulationPanel();
  renderCableLayer();
}

function stopSimulation() {
  state.simulation.running = false;
  state.simulation.blockReason = "";
  if (simulationTimer) {
    window.clearInterval(simulationTimer);
    simulationTimer = null;
  }
  updateSimulationUi();
  renderDetails();
  renderRackInfo();
  renderSimulationPanel();
  renderCableLayer();
}

function updateSimulationUi() {
  simulationBtn.classList.toggle("is-running", state.simulation.running);
  simulationBtn.setAttribute("aria-pressed", String(state.simulation.running));
  simulationBtn.textContent = state.simulation.running ? "Rack stoppen" : "Rack starten";
}

function deviceFace(part, view) {
  const sideClass = view === "rear" ? "device-face--rear" : "device-face--front";
  return `<span class="device-face ${sideClass}">${view === "rear" ? rearFace(part) : frontFace(part)}</span>`;
}

function frontFace(part) {
  switch (part.id) {
    case "patch":
      return `${ports(24)}${statusLeds(2)}`;
    case "switch":
      return `${statusLeds(3)}${ports(24)}${ports(4, "port port--sfp")}`;
    case "switch48":
      return `${statusLeds(4)}${ports(48)}${ports(4, "port port--sfp")}`;
    case "coreSwitch2u":
      return `${display("CORE")}${ports(24)}${ports(16, "port port--sfp")}${fanBank(2)}`;
    case "router1u":
      return `${display("WAN")}${statusLeds(3)}${ports(8)}${ports(4, "port port--sfp")}`;
    case "firewall":
      return `${display("SEC")}${statusLeds(4)}${ports(8)}${ports(2, "port port--sfp")}`;
    case "ids1u":
      return `${display("IDS")}${statusLeds(4)}${ports(6)}${ports(2, "port port--sfp")}`;
    case "server1u":
      return `${drives(4)}${vent()}${statusLeds(3)}`;
    case "server2u":
      return `${drives(8)}${vent()}${statusLeds(3)}`;
    case "gpu4u":
      return `${drives(8, "drive drive--tall")}${fanBank(4)}${statusLeds(4)}`;
    case "blade6u":
      return `${display("BLADE")}${drives(16, "drive drive--tall")}${fanBank(4)}${statusLeds(4)}`;
    case "storage4u":
      return `${drives(16, "drive drive--tall")}${statusLeds(3)}`;
    case "nas2u":
      return `${display("NAS")}${drives(8)}${ports(4)}${statusLeds(3)}`;
    case "tape2u":
      return `${display("LTO")}${vent()}${statusLeds(2)}`;
    case "ups3u":
      return `${display("UPS")}${batteryBars()}${vent()}${statusLeds(2)}`;
    case "ups5u":
      return `${display("UPS")}${batteryBars()}${batteryBars()}${vent()}${statusLeds(3)}`;
    case "pdu1u":
      return `${display("PDU")}${outlets(8)}${statusLeds(1)}`;
    case "pdu0u":
      return `${display("PDU")}${outlets(12)}${statusLeds(2)}`;
    case "cable1u":
      return `<span class="brush"></span>`;
    case "kvm1u":
      return `${display("KVM")}${ports(1)}${statusLeds(2)}${vent()}`;
    case "blank2u":
      return `<span class="blank-face"></span>`;
    default:
      return `${vent()}${statusLeds(2)}`;
  }
}

function rearFace(part) {
  switch (part.id) {
    case "patch":
      return `${ports(24)}${cableTieRail()}`;
    case "switch":
      return `${ports(4, "port port--sfp")}${fanBank(3)}${psuBank(1)}`;
    case "switch48":
      return `${ports(4, "port port--sfp")}${fanBank(3)}${psuBank(2)}`;
    case "coreSwitch2u":
      return `${ports(16, "port port--sfp")}${fanBank(4)}${psuBank(2)}`;
    case "router1u":
      return `${ports(8)}${ports(4, "port port--sfp")}${fanBank(2)}${psuBank(1)}`;
    case "firewall":
      return `${ports(10)}${ioBank(3)}${fanBank(2)}`;
    case "ids1u":
      return `${ports(6)}${ports(2, "port port--sfp")}${fanBank(2)}${psuBank(1)}`;
    case "server1u":
      return `${psuBank(2)}${fanBank(4)}${ioBank(5)}`;
    case "server2u":
      return `${psuBank(2)}${fanBank(5)}${ioBank(6)}`;
    case "gpu4u":
      return `${psuBank(2)}${fanBank(6)}${ioBank(6)}${ports(4, "port port--sfp")}`;
    case "blade6u":
      return `${psuBank(4)}${fanBank(6)}${ports(8, "port port--sfp")}`;
    case "storage4u":
      return `${psuBank(2)}${fanBank(4)}${ports(4, "port port--sfp")}`;
    case "nas2u":
      return `${psuBank(1)}${fanBank(3)}${ports(4)}${ports(2, "port port--sfp")}`;
    case "tape2u":
      return `${psuBank(1)}${fanBank(2)}${ports(2)}${ioBank(2)}`;
    case "ups3u":
      return `${outlets(6)}${psuBank(1)}${fanBank(2)}`;
    case "ups5u":
      return `${outlets(8)}${psuBank(2)}${fanBank(3)}`;
    case "pdu1u":
      return `${outlets(12)}${display("16A")}`;
    case "pdu0u":
      return `${outlets(16)}${display("32A")}`;
    case "cable1u":
      return `<span class="brush"></span>${cableTieRail()}`;
    case "kvm1u":
      return `${psuBank(1)}${ports(1)}${ioBank(4)}`;
    case "blank2u":
      return `<span class="blank-face"></span>`;
    default:
      return `${fanBank(2)}${ioBank(3)}`;
  }
}

function ports(count, className = "port") {
  return `<span class="port-bank">${repeat(count, `<span class="${className}"></span>`)}</span>`;
}

function drives(count, className = "drive") {
  return `<span class="drive-bank">${repeat(count, `<span class="${className}"></span>`)}</span>`;
}

function statusLeds(count) {
  const colors = ["led", "led led--amber", "led led--blue"];
  return `<span class="status-bank">${Array.from({ length: count }, (_, index) => `<span class="${colors[index % colors.length]}"></span>`).join("")}</span>`;
}

function fanBank(count) {
  return `<span class="fan-bank">${repeat(count, `<span class="fan"></span>`)}</span>`;
}

function psuBank(count) {
  return `<span class="psu-bank">${repeat(count, `<span class="psu"></span>`)}</span>`;
}

function ioBank(count) {
  return `<span class="io-bank">${repeat(count, `<span class="io"></span>`)}</span>`;
}

function outlets(count) {
  return `<span class="outlet-bank">${repeat(count, `<span class="outlet"></span>`)}</span>`;
}

function display(text) {
  return `<span class="display">${text}</span>`;
}

function vent() {
  return `<span class="vent-bank"></span>`;
}

function batteryBars() {
  return `<span class="battery-bars"><span></span><span></span><span></span></span>`;
}

function cableTieRail() {
  return `<span class="cable-rail"></span>`;
}

function repeat(count, markup) {
  return Array.from({ length: count }, () => markup).join("");
}

function markDropTargets() {
  rackGrid.querySelectorAll(".rack-row").forEach((row) => {
    const unit = Number(row.dataset.unit);
    const dropClass = getDropClass(unit);
    row.classList.toggle("is-target", dropClass.includes("is-target"));
    row.classList.toggle("is-blocked", dropClass.includes("is-blocked"));
  });
}

function getDropClass(unit) {
  const part = getPart(state.draggingPartId);
  if (!part || !state.dragOverUnit) return "";

  const startUnit = state.dragOverUnit - part.units + 1;
  const isInTargetRange = unit >= startUnit && unit <= state.dragOverUnit;
  const fits = canPlace(part, state.dragOverUnit, state.draggingItemId);

  if (fits && isInTargetRange) return " is-target";
  if (!fits && unit === state.dragOverUnit) return " is-blocked";
  return "";
}

function placePart(partId, topUnit) {
  const part = getPart(partId);
  if (!part || !canPlace(part, topUnit)) {
    state.dragOverUnit = null;
    renderRackRows();
    return;
  }

  pushHistory();
  const startUnit = topUnit - part.units + 1;
  const item = {
    id: `${part.id}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    partId: part.id,
    name: part.name,
    units: part.units,
    startUnit
  };
  state.placed.push(item);
  state.selectedId = item.id;
  state.selectedInventoryPartId = null;
  state.dragOverUnit = null;
  render();
}

function movePlacedItem(itemId, topUnit) {
  const item = getPlaced(itemId);
  const part = item ? getPart(item.partId) : null;
  if (!item || !part || !canPlace(part, topUnit, item.id)) {
    state.draggingItemId = null;
    state.draggingPartId = null;
    state.dragOverUnit = null;
    renderRackRows();
    return;
  }

  pushHistory();
  item.startUnit = topUnit - item.units + 1;
  state.selectedId = item.id;
  state.selectedInventoryPartId = null;
  state.draggingItemId = null;
  state.draggingPartId = null;
  state.dragOverUnit = null;
  render();
}

function canPlace(part, topUnit, ignoreItemId = null) {
  if (!part) return false;
  const startUnit = topUnit - part.units + 1;
  if (startUnit < 1 || topUnit > state.rack.units) return false;

  return !state.placed.some((item) => {
    if (item.id === ignoreItemId) return false;
    const itemTop = item.startUnit + item.units - 1;
    return startUnit <= itemTop && topUnit >= item.startUnit;
  });
}

function selectInventoryPart(part) {
  if (!part) return;
  state.selectedId = null;
  state.selectedInventoryPartId = part.id;
  renderInventoryPartDetails(part);
}

function renderInventoryPartDetails(part) {
  const description = partDescriptions[part.id] || "Rack-Komponente für die Infrastrukturplanung.";
  const metrics = partMetrics[part.id] || {};
  details.innerHTML = `
    <div class="detail-card">
      <h3>${part.name}</h3>
      <p class="detail-description">${description}</p>
      <dl>
        <dt>Höhe</dt><dd>${part.units}U</dd>
        <dt>Kategorie</dt><dd>${part.category}</dd>
        <dt>Leistung</dt><dd>${part.power}</dd>
        <dt>Gewicht</dt><dd>${part.weight}</dd>
        <dt>Ports</dt><dd>${formatPortSummary(metrics)}</dd>
      </dl>
    </div>
  `;
}

function renderStats() {
  const used = state.placed.reduce((sum, item) => sum + item.units, 0);
  const free = state.rack.units - used;
  const percent = Math.round((used / state.rack.units) * 100);
  usedUnits.textContent = `${used}U`;
  freeUnits.textContent = `${free}U`;
  fillPercent.textContent = `${percent}%`;
  fillMeter.style.width = `${percent}%`;
}

function renderDetails() {
  const selected = state.placed.find((item) => item.id === state.selectedId);
  if (!selected) {
    const inventoryPart = state.selectedInventoryPartId ? getPart(state.selectedInventoryPartId) : null;
    if (inventoryPart) {
      renderInventoryPartDetails(inventoryPart);
      return;
    }
    details.innerHTML = `<div class="empty-state">Kein Bauteil ausgewählt.</div>`;
    return;
  }

  const part = getPart(selected.partId);
  if (!part) {
    details.innerHTML = `<div class="empty-state">Bauteil nicht gefunden.</div>`;
    return;
  }
  const description = partDescriptions[part.id] || "Rack-Komponente für die Infrastrukturplanung.";
  const metrics = partMetrics[part.id] || {};
  const topUnit = selected.startUnit + selected.units - 1;
  const live = calculateDeviceLiveMetrics(selected, part, metrics);
  details.innerHTML = `
    <div class="detail-card">
      <h3>${part.name}</h3>
      <p class="detail-description">${description}</p>
      <dl>
        <dt>Position</dt><dd>U${selected.startUnit} bis U${topUnit}</dd>
        <dt>Ansicht</dt><dd>${state.view === "front" ? "Front" : "Rückseite"}</dd>
        <dt>Höhe</dt><dd>${part.units}U</dd>
        <dt>Kategorie</dt><dd>${part.category}</dd>
        <dt>Leistung</dt><dd>${part.power}</dd>
        <dt>Gewicht</dt><dd>${part.weight}</dd>
        <dt>Ports</dt><dd>${formatPortSummary(metrics)}</dd>
      </dl>
      ${deviceLiveSection(live)}
      <div class="detail-actions">
        <button class="action-button" type="button" data-move="1">Hoch</button>
        <button class="action-button" type="button" data-move="-1">Runter</button>
        <button class="action-button danger" type="button" data-remove="${selected.id}">Entfernen</button>
      </div>
    </div>
  `;

  details.querySelectorAll("[data-move]").forEach((button) => {
    button.addEventListener("click", () => moveSelected(Number(button.dataset.move)));
  });
  details.querySelector("[data-remove]")?.addEventListener("click", () => removeSelected());
}

function calculateDeviceLiveMetrics(item, part, metrics) {
  const rackMetrics = calculateRackMetrics();
  const simulation = calculateSimulationMetrics(rackMetrics);
  const cableCounts = getDeviceCableCounts(item.id);
  const watts = metrics.watts || 0;
  const role = metrics.powerRole || "passive";
  const needsPower = watts > 0;
  const powered = !needsPower || hasPowerFeed(item);
  const running = state.simulation.running && powered;
  const dataCapacityGbps = cableCounts.ethernet * 1 + cableCounts.fiber * 10;
  const powerPercent = rackMetrics.pduWatts ? clamp(Math.round((rackMetrics.totalWatts / rackMetrics.pduWatts) * 100), 0, 140) : 0;

  let utilization = 0;
  if (running) {
    if (part.category === "Netzwerk" || part.category === "Security") {
      utilization = simulation.networkLoad + dataCapacityGbps * 1.4;
    } else if (part.category === "Compute") {
      utilization = simulation.computeLoad + (metrics.fiberPorts || 0) * 1.5;
    } else if (part.category === "Storage") {
      utilization = simulation.computeLoad * 0.52 + simulation.networkLoad * 0.36;
    } else if (part.category === "Strom") {
      utilization = powerPercent;
    } else {
      utilization = 8;
    }
  }
  utilization = clamp(Math.round(utilization), 0, 100);

  const trafficGbps = running && dataCapacityGbps
    ? Math.min(dataCapacityGbps, dataCapacityGbps * utilization / 100)
    : 0;
  const liveWatts = watts
    ? (running ? Math.round(watts * (0.38 + utilization / 100 * 0.62)) : Math.round(watts * 0.05))
    : 0;
  const temperature = running && liveWatts
    ? (23 + liveWatts / 95 + utilization / 22).toFixed(1)
    : "0.0";
  const status = role === "passive"
    ? "Passiv"
    : (!powered ? "Ohne Strom" : (state.simulation.running ? "Live" : "Bereit"));
  const statusClass = !powered ? "is-blocked" : (running ? "is-running" : "is-idle");

  return {
    status,
    statusClass,
    utilization,
    ratedWatts: watts,
    liveWatts,
    trafficGbps: trafficGbps.toFixed(2),
    dataCapacityGbps,
    temperature,
    cableCounts,
    powered,
    running,
    note: !powered
      ? "Dieses Gerät hat aktuell kein Stromkabel zu einer PDU oder USV."
      : (running ? "Live-Werte werden aus Rack-Last, Gerätetyp und angeschlossenen Kabeln berechnet." : "Starte das Rack, um Live-Werte für dieses Gerät zu sehen.")
  };
}

function getDeviceCableCounts(itemId) {
  return state.cables.reduce((counts, cable) => {
    if (cable.from !== itemId && cable.to !== itemId) return counts;
    if (counts[cable.type] !== undefined) counts[cable.type] += 1;
    return counts;
  }, { ethernet: 0, fiber: 0, power: 0 });
}

function deviceLiveSection(live) {
  const trafficPercent = live.dataCapacityGbps ? clamp(Math.round((Number(live.trafficGbps) / live.dataCapacityGbps) * 100), 0, 100) : 0;
  const powerPercent = live.ratedWatts ? clamp(Math.round((live.liveWatts / live.ratedWatts) * 100), 0, 100) : 0;
  const tempPercent = live.running ? clamp(Math.round((Number(live.temperature) / 55) * 100), 0, 100) : 0;
  return `
    <section class="device-live-card ${live.statusClass}">
      <div class="device-live-head">
        <h4>Live-Gerätedaten</h4>
        <span>${live.status}</span>
      </div>
      <div class="device-live-grid">
        ${deviceLiveMetric("Last", `${live.utilization}%`, live.utilization)}
        ${deviceLiveMetric("Traffic", `${live.trafficGbps} Gbit/s`, trafficPercent)}
        ${deviceLiveMetric("Verbrauch", `${formatNumber(live.liveWatts)} W`, powerPercent)}
        ${deviceLiveMetric("Temp.", `${live.temperature} °C`, tempPercent)}
      </div>
      <dl class="device-live-list">
        <dt>Ethernet</dt><dd>${live.cableCounts.ethernet}</dd>
        <dt>Glasfaser</dt><dd>${live.cableCounts.fiber}</dd>
        <dt>Strom</dt><dd>${live.cableCounts.power}</dd>
      </dl>
      <p>${live.note}</p>
    </section>
  `;
}

function deviceLiveMetric(label, value, percent) {
  return `
    <article class="device-live-metric">
      <span>${label}</span>
      <strong>${value}</strong>
      <div class="simulation-meter" aria-hidden="true"><span style="--value: ${clamp(percent, 0, 100)}%"></span></div>
    </article>
  `;
}

function formatPortSummary(metrics) {
  const ports = [];
  if (metrics.networkPorts) ports.push(`${metrics.networkPorts} Ethernet`);
  if (metrics.fiberPorts) ports.push(`${metrics.fiberPorts} Glasfaser`);
  if (metrics.powerPorts) ports.push(`${metrics.powerPorts} Strom`);
  return ports.length ? ports.join(" · ") : "Keine aktiven Anschlüsse";
}

function moveSelected(direction) {
  const selected = state.placed.find((item) => item.id === state.selectedId);
  if (!selected) return;
  const nextStart = selected.startUnit + direction;
  const nextTop = nextStart + selected.units - 1;
  if (nextStart < 1 || nextTop > state.rack.units) return;

  const collides = state.placed.some((item) => {
    if (item.id === selected.id) return false;
    const itemTop = item.startUnit + item.units - 1;
    return nextStart <= itemTop && nextTop >= item.startUnit;
  });
  if (collides) return;

  pushHistory();
  selected.startUnit = nextStart;
  render();
}

function removeSelected() {
  if (!state.selectedId) return;
  removePlacedItem(state.selectedId);
}

function removePlacedItem(itemId) {
  if (!itemId) return;
  pushHistory();
  state.placed = state.placed.filter((item) => item.id !== itemId);
  state.cables = state.cables.filter((cable) => cable.from !== itemId && cable.to !== itemId);
  state.selectedId = null;
  state.selectedInventoryPartId = null;
  state.cableDraftFrom = null;
  state.draggingItemId = null;
  state.draggingPartId = null;
  state.dropHandled = true;
  render();
}

function pushHistory() {
  state.history.push({
    rackId: state.rack.id,
    selectedId: state.selectedId,
    selectedInventoryPartId: state.selectedInventoryPartId,
    cables: state.cables.map((cable) => ({ ...cable })),
    placed: state.placed.map((item) => ({ ...item }))
  });
  if (state.history.length > 30) state.history.shift();
}

function removeDanglingCables() {
  const ids = new Set(state.placed.map((item) => item.id));
  state.cables = state.cables.filter((cable) => ids.has(cable.from) && ids.has(cable.to));
}

function getPart(partId) {
  return parts.find((part) => part.id === partId);
}

function getPlaced(itemId) {
  return state.placed.find((item) => item.id === itemId);
}

function rearName(part) {
  if (part.kind === "blank") return `${part.name} Rückseite`;
  if (part.category === "Netzwerk") return `${part.name} Ports`;
  if (part.category === "Strom") return `${part.name} Anschlüsse`;
  return `${part.name} I/O`;
}

function renderRackInfo() {
  if (!rackInfoContent) return;
  const metrics = calculateRackMetrics();
  enforceSimulationReadiness(metrics);
  rackInfoContent.innerHTML = `
    <div class="info-grid">
      ${infoTile("Auslastung", `${metrics.usedUnits}U / ${state.rack.units}U`, `${metrics.fillPercent}% belegt`)}
      ${infoTile("Strom", `${formatNumber(metrics.totalWatts)} W`, `${metrics.amps} A bei 230 V`)}
      ${infoTile("Wärme", `${formatNumber(metrics.heatBtu)} BTU/h`, `${metrics.coolingKw} kW Kühllast`)}
      ${infoTile("Gewicht", `${formatNumber(metrics.weightKg)} kg`, `${metrics.weightPerU} kg pro belegter U`)}
      ${infoTile("USV", metrics.upsVa ? `${formatNumber(metrics.upsVa)} VA` : "Keine", metrics.upsLoad)}
      ${infoTile("PDU", metrics.pduWatts ? `${formatNumber(metrics.pduWatts)} W Budget` : "Keine", metrics.pduLoad)}
    </div>
    <div class="info-section">
      <h3>Geräte</h3>
      <dl class="info-list">
        <dt>Aktive Verbraucher</dt><dd>${metrics.activeLoads}</dd>
        <dt>Netzwerkports</dt><dd>${metrics.networkPorts} Kupfer · ${metrics.fiberPorts} SFP/Glasfaser</dd>
        <dt>Compute / Storage</dt><dd>${metrics.computeCount} Server · ${metrics.storageCount} Storage</dd>
        <dt>Passivteile</dt><dd>${metrics.passiveCount}</dd>
      </dl>
    </div>
    <div class="info-section">
      <h3>Verkabelung</h3>
      <dl class="info-list">
        <dt>Ethernet</dt><dd>${metrics.cables.ethernet}</dd>
        <dt>Glasfaser</dt><dd>${metrics.cables.fiber}</dd>
        <dt>Strom</dt><dd>${metrics.cables.power}</dd>
        <dt>Gesamt</dt><dd>${state.cables.length}</dd>
      </dl>
    </div>
    <div class="info-section">
      <h3>Bewertung</h3>
      <p class="info-note ${metrics.riskClass}">${metrics.riskText}</p>
    </div>
  `;
}

function renderSimulationPanel() {
  if (!simulationContent) return;
  const metrics = calculateRackMetrics();
  enforceSimulationReadiness(metrics);
  const readiness = validateSimulationReadiness(metrics);
  const simulation = calculateSimulationMetrics(metrics);
  const blocked = !readiness.ok || Boolean(state.simulation.blockReason);
  const statusClass = state.simulation.running ? "is-running" : (blocked ? "is-blocked" : "is-idle");
  const statusTitle = state.simulation.running ? "Rack läuft" : (blocked ? "Nicht bereit" : "Bereit");
  const statusDetail = state.simulation.running
    ? `${simulation.uptime} Laufzeit · ${metrics.activeLoads} aktive Verbraucher`
    : (blocked ? (state.simulation.blockReason || readiness.message) : "Simulation kann gestartet werden.");
  const statusLabel = state.simulation.running ? "Live" : (blocked ? "Blockiert" : "Bereit");
  const capacity = Number(simulation.capacityGbps) || 0;
  const throughput = Number(simulation.throughputGbps) || 0;
  const trafficPercent = capacity ? clamp(Math.round((throughput / capacity) * 100), 0, 100) : 0;
  const pduPercent = metrics.pduWatts ? clamp(Math.round((metrics.totalWatts / metrics.pduWatts) * 100), 0, 140) : 0;
  const upsPercent = metrics.upsVa ? clamp(Math.round((metrics.totalWatts / metrics.upsVa) * 100), 0, 140) : 0;
  const thermalPercent = state.simulation.running ? clamp(Math.round((Number(simulation.exhaustTemp) / 55) * 100), 0, 100) : 0;
  const powerReserve = metrics.pduWatts ? Math.max(0, metrics.pduWatts - metrics.totalWatts) : 0;
  const upsReserve = metrics.upsVa ? Math.max(0, metrics.upsVa - metrics.totalWatts) : 0;
  const note = state.simulation.running
    ? "Live-Daten werden aus Stromlast, Geräten, Ports und Kabeln berechnet."
    : (blocked ? (state.simulation.blockReason || readiness.message) : "Starte das Rack, um dynamische Lasten und Traffic-Signale zu sehen.");
  const signalBars = Array.from({ length: 18 }, (_, index) => {
    const wave = state.simulation.running
      ? (Math.sin((state.simulation.tick + index) / 1.6) + 1) * 22
      : 0;
    const level = state.simulation.running
      ? clamp(Math.round(12 + simulation.networkLoad * 0.52 + wave), 8, 94)
      : 8;
    return `<span class="signal-bar" style="--level: ${level}%; --delay: ${index * 45}ms"></span>`;
  }).join("");

  if (simulationStatusLabel) simulationStatusLabel.textContent = statusLabel;
  simulationContent.className = `panel-scroll simulation-live ${statusClass}`;
  simulationContent.innerHTML = `
    <section class="simulation-card simulation-status">
      <span class="simulation-led" aria-hidden="true"></span>
      <div>
        <strong>${statusTitle}</strong>
        <span>${statusDetail}</span>
      </div>
    </section>
    <div class="simulation-kpis">
      ${simulationKpi("Datenverkehr", `${simulation.throughputGbps} Gbit/s`, `${simulation.capacityGbps} Gbit/s Kapazität`, trafficPercent)}
      ${simulationKpi("Compute", `${simulation.computeLoad}%`, `${metrics.computeCount} Server · ${metrics.storageCount} Storage`, simulation.computeLoad)}
      ${simulationKpi("Thermik", `${simulation.exhaustTemp} °C`, `${simulation.inletTemp} °C Einlass`, thermalPercent)}
      ${simulationKpi("Strom", `${pduPercent}%`, metrics.pduWatts ? `${formatNumber(powerReserve)} W Reserve` : "Keine PDU", Math.min(pduPercent, 100))}
    </div>
    <section class="simulation-card">
      <h3>Traffic-Signal</h3>
      <div class="signal-graph" aria-hidden="true">${signalBars}</div>
    </section>
    <section class="simulation-card">
      <h3>Live-Werte</h3>
      <dl class="simulation-detail-list">
        <div class="simulation-detail-row"><dt>Latenz</dt><dd><strong>${simulation.latencyMs} ms</strong></dd></div>
        <div class="simulation-detail-row"><dt>Paketverlust</dt><dd><strong>${simulation.packetLoss}%</strong></dd></div>
        <div class="simulation-detail-row"><dt>Lüfter</dt><dd><strong>${formatNumber(simulation.fanRpm)} rpm</strong></dd></div>
        <div class="simulation-detail-row"><dt>Stromkabel</dt><dd><strong>${metrics.cables.power}</strong></dd></div>
        <div class="simulation-detail-row"><dt>USV-Last</dt><dd><strong>${metrics.upsVa ? `${upsPercent}% · ${formatNumber(upsReserve)} VA Reserve` : "Keine USV"}</strong></dd></div>
      </dl>
    </section>
    <p class="simulation-note">${note}</p>
  `;
}

function enforceSimulationReadiness(metrics) {
  const readiness = validateSimulationReadiness(metrics);
  if (!state.simulation.running) {
    if (state.simulation.blockReason && readiness.ok) state.simulation.blockReason = "";
    return;
  }
  if (readiness.ok) return;
  state.simulation.running = false;
  state.simulation.blockReason = readiness.message;
  if (simulationTimer) {
    window.clearInterval(simulationTimer);
    simulationTimer = null;
  }
  updateSimulationUi();
}

function validateSimulationReadiness(metrics) {
  const activeLoads = getActiveLoadItems();
  if (!activeLoads.length) return { ok: true, message: "" };
  if (!metrics.pduWatts) return { ok: false, message: "Keine PDU vorhanden." };
  if (metrics.totalWatts > metrics.pduWatts) return { ok: false, message: "Nicht genug PDU-Strombudget." };
  if (metrics.upsVa && metrics.totalWatts > metrics.upsVa) return { ok: false, message: "USV-Leistung reicht nicht aus." };

  const unpowered = activeLoads.filter((item) => !hasPowerFeed(item));
  if (unpowered.length) {
    const part = getPart(unpowered[0].partId);
    return { ok: false, message: `${part?.name || "Ein Gerät"} hat kein Stromkabel.` };
  }

  return { ok: true, message: "" };
}

function getActiveLoadItems() {
  return state.placed.filter((item) => (partMetrics[item.partId] || {}).watts > 0);
}

function hasPowerFeed(item) {
  return state.cables.some((cable) => {
    if (cable.type !== "power") return false;
    const otherId = cable.from === item.id ? cable.to : cable.to === item.id ? cable.from : null;
    if (!otherId) return false;
    const other = getPlaced(otherId);
    const role = other ? getPowerRole(other) : "passive";
    return role === "source" || role === "distribution";
  });
}

function calculateRackMetrics() {
  const usedUnits = state.placed.reduce((sum, item) => sum + item.units, 0);
  const fillPercent = Math.round((usedUnits / state.rack.units) * 100);
  const counts = { ethernet: 0, fiber: 0, power: 0 };
  state.cables.forEach((cable) => {
    if (counts[cable.type] !== undefined) counts[cable.type] += 1;
  });

  const totals = state.placed.reduce((acc, item) => {
    const part = getPart(item.partId);
    const metrics = partMetrics[item.partId] || {};
    acc.totalWatts += metrics.watts || 0;
    acc.weightKg += metrics.weightKg || 0;
    acc.networkPorts += metrics.networkPorts || 0;
    acc.fiberPorts += metrics.fiberPorts || 0;
    acc.upsVa += metrics.upsVa || 0;
    acc.pduWatts += (metrics.pduAmps || 0) * 230;
    if ((metrics.watts || 0) > 0) acc.activeLoads += 1;
    if (part?.category === "Compute") acc.computeCount += 1;
    if (part?.category === "Storage") acc.storageCount += 1;
    if ((metrics.powerRole || "passive") === "passive") acc.passiveCount += 1;
    return acc;
  }, {
    totalWatts: 0,
    weightKg: 0,
    networkPorts: 0,
    fiberPorts: 0,
    upsVa: 0,
    pduWatts: 0,
    activeLoads: 0,
    computeCount: 0,
    storageCount: 0,
    passiveCount: 0
  });

  const heatBtu = Math.round(totals.totalWatts * 3.412);
  const amps = totals.totalWatts ? (totals.totalWatts / 230).toFixed(1) : "0.0";
  const coolingKw = (totals.totalWatts / 1000).toFixed(2);
  const weightPerU = usedUnits ? (totals.weightKg / usedUnits).toFixed(1) : "0.0";
  const upsLoadPercent = totals.upsVa ? Math.round((totals.totalWatts / totals.upsVa) * 100) : 0;
  const pduLoadPercent = totals.pduWatts ? Math.round((totals.totalWatts / totals.pduWatts) * 100) : 0;

  let riskClass = "is-good";
  let riskText = "Rack wirkt unkritisch: Strom, Gewicht und Platz sind im normalen Bereich.";
  if (!totals.pduWatts && totals.totalWatts > 0) {
    riskClass = "is-warn";
    riskText = "Es sind Verbraucher eingebaut, aber keine PDU. Für eine realistische Planung sollte mindestens eine PDU ergänzt werden.";
  } else if (pduLoadPercent > 80 || upsLoadPercent > 80 || fillPercent > 85) {
    riskClass = "is-warn";
    riskText = "Das Rack nähert sich einer Kapazitätsgrenze. Prüfe Strombudget, USV-Reserve, Kühlung und freie Höheneinheiten.";
  }
  if (pduLoadPercent > 100 || upsLoadPercent > 100) {
    riskClass = "is-danger";
    riskText = "Mindestens ein Strombudget ist überschritten. Verteile Lasten oder erhöhe PDU/USV-Kapazität.";
  }

  return {
    ...totals,
    usedUnits,
    fillPercent,
    heatBtu,
    amps,
    coolingKw,
    weightPerU,
    pduWatts: Math.round(totals.pduWatts),
    upsLoad: totals.upsVa ? `${upsLoadPercent}% geschätzte Auslastung` : "Keine USV-Reserve geplant",
    pduLoad: totals.pduWatts ? `${pduLoadPercent}% geschätzte Auslastung` : "Kein Stromverteiler geplant",
    cables: counts,
    riskClass,
    riskText
  };
}

function calculateSimulationMetrics(metrics) {
  const tick = state.simulation.tick;
  const running = state.simulation.running;
  const ethernetLinks = metrics.cables.ethernet;
  const fiberLinks = metrics.cables.fiber;
  const capacityGbps = ethernetLinks * 1 + fiberLinks * 10;
  const deviceFactor = metrics.computeCount * 0.18 + metrics.storageCount * 0.22 + metrics.activeLoads * 0.08;
  const cableFactor = capacityGbps ? Math.min(0.7, capacityGbps / 80) : 0;
  const wave = running ? (Math.sin(tick / 2.4) + 1) / 2 : 0;
  const jitter = running ? (Math.sin(tick / 1.3 + metrics.totalWatts / 250) + 1) / 2 : 0;
  const networkLoad = running && capacityGbps
    ? clamp(Math.round((18 + deviceFactor * 35 + cableFactor * 20 + wave * 24)), 4, 96)
    : 0;
  const throughputGbps = running
    ? Math.min(capacityGbps, capacityGbps * networkLoad / 100)
    : 0;
  const computeLoad = running
    ? clamp(Math.round(12 + metrics.computeCount * 14 + metrics.storageCount * 10 + jitter * 26), 0, 98)
    : 0;
  const inletTemp = running ? (20 + metrics.totalWatts / 520 + wave * 1.8).toFixed(1) : "0.0";
  const exhaustTemp = running ? (Number(inletTemp) + 4 + metrics.totalWatts / 360 + computeLoad / 28).toFixed(1) : "0.0";
  const latencyMs = running && capacityGbps
    ? calculateLatencyMs({ ethernetLinks, fiberLinks, networkLoad, jitter, metrics }).toFixed(2)
    : "0.00";
  const packetLoss = running && capacityGbps
    ? Math.max(0, (networkLoad - 82) * 0.015 + (metrics.cables.ethernet > metrics.networkPorts ? 0.2 : 0)).toFixed(2)
    : "0.00";
  const fanRpm = running ? Math.round(1200 + metrics.totalWatts * 1.35 + computeLoad * 16 + wave * 180) : 0;
  return {
    capacityGbps: capacityGbps.toFixed(capacityGbps % 1 ? 1 : 0),
    throughputGbps: throughputGbps.toFixed(2),
    networkLoad,
    computeLoad,
    latencyMs,
    packetLoss,
    inletTemp,
    exhaustTemp,
    fanRpm,
    uptime: running ? formatDuration(Date.now() - state.simulation.startedAt) : "00:00"
  };
}

function calculateLatencyMs({ ethernetLinks, fiberLinks, networkLoad, jitter, metrics }) {
  const dataLinks = ethernetLinks + fiberLinks;
  if (!dataLinks) return 0;

  const copperShare = ethernetLinks / dataLinks;
  const fiberShare = fiberLinks / dataLinks;
  const mediaLatency = copperShare * 0.24 + fiberShare * 0.08;
  const switchingLatency = 0.12 + Math.min(0.18, dataLinks * 0.006);
  const loadPenalty = Math.pow(networkLoad / 100, 2) * (fiberShare > copperShare ? 0.22 : 0.45);
  const endpointPenalty = Math.min(0.25, (metrics.computeCount + metrics.storageCount) * 0.025);
  const jitterPenalty = jitter * 0.05;

  return clamp(mediaLatency + switchingLatency + loadPenalty + endpointPenalty + jitterPenalty, 0.08, 1.6);
}

function simulationKpi(label, value, detail, percent) {
  return `
    <article class="simulation-kpi">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${detail}</small>
      <div class="simulation-meter" aria-hidden="true"><span style="--value: ${clamp(percent, 0, 100)}%"></span></div>
    </article>
  `;
}

function infoTile(label, value, detail) {
  return `
    <article class="info-tile">
      <span>${label}</span>
      <strong>${value}</strong>
      <small>${detail}</small>
    </article>
  `;
}

function formatNumber(value) {
  return new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(value);
}

function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

init();
