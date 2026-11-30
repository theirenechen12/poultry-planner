import p2000klinefarms from "../assets/p2000klinefarms.jpg";
import p2000klinetorrance from "../assets/p2000klinetorrance.jpg";

import { useState } from "react";

const stores = [
  {
    id: "p2000klinefarms",
    name: "P2000 K Line Farms",
    address: "TBA",
    phone: "TBA",
    description: [
    "Scheduled to open soon it will be the main processing facility for P2000 K Line Farms chickens. It specializes in free-range chickens and wholesales their chickens to grocery stores and their planned retail store in Torrance. It plans to be open to the public but will redirect you to one of its retail shops."
    ],    
    image: p2000klinefarms,
    alt: "Front entrance of P2000 K Line Farms"
  },
  {
    id: "p2000klinetorrance",
    name: "P2000 K Line Fresh Poultry",
    address: "TBA",
    phone: "TBA",
    description: [
    "Scheduled to open soon and in the approval and planning process. Located in Torrance, they sell chickens which are sourced from their processing plant whose location is yet to be decided, though since the processing plant is in development they may source them from Wing Lee Farms in Chino for the time being if opened first before the processing facility",
    ],
    image: p2000klinetorrance,
    alt: "Front entrance of P2000 K Line Fresh Poultry"
  }
];

//to add more stores add more imports and more elements to array

export default function P2000KLine() {
  const [selectedId, setSelectedId] = useState("");

  const selectedStore = stores.find(
    (store) => store.id === selectedId
  );

  return (
    <main>
      <h1>P2000 K Line Farms</h1>

      <label htmlFor="store">Choose an address: </label>

      <select
        id="store"
        value={selectedId}
        onChange={(event) => setSelectedId(event.target.value)}
        >
        <option value="">(Select)</option>

        {stores.map((store) => (
            <option key={store.id} value={store.id}>
            {store.address}
            </option>
        ))}
        </select>

      {selectedStore && (
        <section>
            <h2>{selectedStore.name}</h2>
            <p>{selectedStore.address}</p>
            <p>{selectedStore.phone}</p>

            <img
            src={selectedStore.image}
            alt={selectedStore.alt}
            style={{ width: "100%", maxWidth: "500px", height: "auto" }}
            />

            {selectedStore.description.map((paragraph, index) => (
            <p key={index} style={{ marginBottom: "16px" }}>
                {paragraph}
            </p>
            ))}
        </section>
        )}
    </main>
  );
}