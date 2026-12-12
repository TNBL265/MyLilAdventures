import maplibregl from 'maplibre-gl';
import mlcontour from 'maplibre-contour';

const DEM_TILES = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png';

export function addTerrain(map) {
    const demSource = new mlcontour.DemSource({
        url: DEM_TILES,
        encoding: 'terrarium',
        maxzoom: 13,
        worker: true
    });
    demSource.setupMaplibre(maplibregl);

    map.addSource('dem', {
        type: 'raster-dem',
        tiles: [DEM_TILES],
        encoding: 'terrarium',
        tileSize: 256,
        maxzoom: 13
    });
    map.addLayer({
        id: 'hillshade',
        type: 'hillshade',
        source: 'dem',
        paint: { 'hillshade-exaggeration': 0.4 }
    });

    map.addSource('contours', {
        type: 'vector',
        tiles: [
            demSource.contourProtocolUrl({
                thresholds: { 11: [200, 1000], 12: [100, 500], 13: [50, 200], 14: [20, 100] },
                contourLayer: 'contours',
                elevationKey: 'ele',
                levelKey: 'level'
            })
        ],
        maxzoom: 15
    });
    map.addLayer({
        id: 'contour-lines',
        type: 'line',
        source: 'contours',
        'source-layer': 'contours',
        paint: {
            'line-color': 'rgba(139, 90, 43, 0.6)',
            'line-width': ['match', ['get', 'level'], 1, 1.2, 0.5]
        }
    });
}