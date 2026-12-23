import {useState} from 'react';
import {
  useMapEvents,
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

export type Position = [number, number];

interface MapClickProps {
  onMapClick?: (position: Position) => void;
}

/*
function MapClickHandler({onMapClick}: MapClickProps) {
  useMapEvents({
    click(e) {
      const position: Position = [e.latlng.lat, e.latlng.lng];
      if (e.originalEvent.altKey) {
      }
      onMapClick?.(position);
    }
  });
  
  return null;
}
*/

function MapClickHandler({setPosition}: {
  setPosition: React.Dispatch<React.SetStateAction<Position>>;
}) {
  useMapEvents({
    click(e) {
      const position: Position = [e.latlng.lat, e.latlng.lng];
      const keys: MouseEvent = e.originalEvent;

      if (keys.altKey) {
        console.log(position);
      } else if (keys.ctrlKey) {
        setPosition(position)
      }
    }
  });
  
  return null;
}

// export function MapView({onMapClick}: MapClickProps) {
export function MapView() {
  const [position, setPosition] = useState<Position>([
    -12.9988,
    -38.5194,
  ]);

  return (
    <MapContainer
      center={position}
      zoom={13}
      scrollWheelZoom={true}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* <MapClickHandler onMapClick={onMapClick} /> */}
      <MapClickHandler setPosition={setPosition}/>

      <Marker position={position}>
        <Popup>
          Salvador, Bahia
        </Popup>
      </Marker>
    </MapContainer>
  );
}
