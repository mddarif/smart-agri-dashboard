import { MapContainer, TileLayer, Circle, Popup } from "react-leaflet";

const FarmMap = () => {
  return (
    <div className="p-6">
      <MapContainer center={[12.97, 77.59]} zoom={15} className="h-[500px]">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Circle center={[12.97, 77.59]} radius={50} pathOptions={{ color: "green" }}>
          <Popup>Healthy Zone</Popup>
        </Circle>
      </MapContainer>
    </div>
  );
};

export default FarmMap;
