/* Modern map-label presentation only. The native label text remains authoritative. */
let modernLabelTheme = 'light';
let modernLabelSizeKey = '';
const modernLabelCache = new Map();

function setModernLabelTheme(theme) {
    if (theme === modernLabelTheme) return;
    modernLabelTheme = theme;
    modernLabelCache.clear();
    if (loadFinished && modernAircraftIconsActive) refreshFilter();
}

function modernAircraftLabelAppearance(plane) {
    if (!modernAircraftIconsActive) return null;
    const scale = globalScale * labelScale;
    const sizeKey = `${scale}:${globalScale}`;
    if (sizeKey !== modernLabelSizeKey) {
        modernLabelCache.clear();
        modernLabelSizeKey = sizeKey;
    }
    const emergency = ['7500','7600','7700'].includes(String(plane.squawk));
    const selected = Boolean(plane.selected);
    const key = `modern-label:${modernLabelTheme}:${sizeKey}:${selected}:${emergency}`;
    if (modernLabelCache.has(key)) return modernLabelCache.get(key);
    const dark = modernLabelTheme === 'dark';
    const fill = emergency ? (dark ? '#ffe5e9' : '#941d36') : (dark ? '#e9f2fb' : '#183951');
    const background = emergency ? (dark ? 'rgba(75,28,41,0.96)' : 'rgba(255,240,243,0.96)')
        : (dark ? 'rgba(20,36,54,0.94)' : 'rgba(248,251,255,0.94)');
    const border = emergency ? (dark ? '#ff879e' : '#cf4965')
        : selected ? (dark ? '#8fcaff' : '#3179b3') : (dark ? '#526b83' : '#9bb0c4');
    const appearance = {key, options:{
        font:`500 ${12 * scale}px/${15 * scale}px system-ui, -apple-system, "Segoe UI", sans-serif`,
        fill:new ol.style.Fill({color:fill}),
        stroke:null,
        backgroundFill:new ol.style.Fill({color:background}),
        backgroundStroke:new ol.style.Stroke({color:border,width:(selected || emergency ? 1.5 : 0.75) * globalScale}),
        padding:[3,5,3,5].map(value => value * globalScale),
    }};
    modernLabelCache.set(key, appearance);
    return appearance;
}
