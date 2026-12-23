// Imports
import {
  useEffect,
} from 'react';

import {
  useMapEvents,
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

// Types and interfaces
export type Position = [number, number];
export interface MapConfig {
  position: Position;
  zoom: number;
}
interface MapViewProps {
  config: MapConfig;
}

// Controllers
function MapController({ config }: MapViewProps) {
  const map = useMap();

  useEffect(() => {
    map.flyTo(config.position, config.zoom);
  }, [map, config.position, config.zoom]);

  return null;
}

function MapClickHandler({setConfig}: {
  setConfig: React.Dispatch<React.SetStateAction<MapConfig>>;
}) {
  useMapEvents({
    click(e) {
      const position: Position = [e.latlng.lat, e.latlng.lng];
      const keys: MouseEvent = e.originalEvent;

      if (keys.altKey) {
        console.log(position);
      } else if (keys.ctrlKey) {
        setConfig(prev => ({
          ...prev,
          position,
        }))
      }
    }
  });
  
  return null;
}



// MapComponent
export function MapView({
  config,
  setConfig,
} :{
  config: MapConfig;
  setConfig: React.Dispatch<React.SetStateAction<MapConfig>>;
}) {
  /*
  const [position, setPosition] = useState<Position>([
    -12.9988,
    -38.5194,
  ]);
  */

  return (
    <MapContainer
      center={config.position}
      zoom={config.zoom}
      scrollWheelZoom={true}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapController config={config} />
      <MapClickHandler setConfig={setConfig} />

      <Marker position={config.position}>
        <Popup>
          Local selecionado
        </Popup>
      </Marker>
    </MapContainer>
  );
}
