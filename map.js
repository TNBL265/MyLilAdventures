import maplibregl from 'maplibre-gl';

export function createMap(container, center, zoom) {
    return new maplibregl.Map({
        container,
        style: 'https://tiles.openfreemap.org/styles/liberty',
        center,
        zoom
    });
}