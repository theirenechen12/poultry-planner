import calfreshvikon from "../assets/calfreshvikon.jpg";
import calpoultry from "../assets/calpoultry.jpg";

import { useState } from "react";

const stores = [
  {
    id: "calpoultry",
    name: "CAL Poultry Vikon",
    address: "8932 E Garvey Ave, Rosemead, CA 91770",
    phone: "(626) 288-1398",
    description: [
    "Operating since 1991 and also known as Chinese American Live Poultry, Dana and Quan Phu have dedicated themselves around raising Vikon chickens, where they are bred in free range farms with no added hormones or antibiotics and are slower grown compared to the commerical Cornish cross. The shop sells Buddhist-style chickens and previously faced risk of closures due to odor complaints. The Phus have filed a lawsuit against these complaints citing discrimination and have since worked to minimize odor complaints and allow the store to remain in operation since.",
    "This store sells varieties of birds, ranging from chickens to quails. It also sells chicken parts and contains a mini grocery shop which sells joss paper and other prayer related items. The birds are sold live, this shop has been known for decades for selling these poultry live, then slaughtering and processing them while you wait, preserving freshness as the bag is handed warm rather than cool to you minutes after slaughter. They were previously known for the Vikon chicken, which the store is named after. It is unknown whether they sell it anymore. Their Vikon chickens are wholesale in Azusa. Unknown whether the Azusa plant is still operational. Their Brown chickens are rumored to come from Cebe Farms, the longtime live poultry supplier for Heritage chickens.",
    ],    
    image: calpoultry,
    alt: "Front entrance of CAL Poultry Vikon"
  },
  {
    id: "calfreshvikon",
    name: "CAL Fresh Vikon",
    address: "789 N Loren Ave, Azusa, CA 91702 (CLOSED)",
    phone: "(626) 815-9793",
    description: [
    "USDA-approved since 1993 Dana and Quan Phu have dedicated themselves around raising Vikon chickens, where they are bred in free range farms with no added hormones or antibiotics and are slower grown compared to the commerical Cornish cross.",
    "This facility is not open to the public and is a wholesale only location that processes exclusively Vikon chickens. They ship out of state and have wholesale to Asian grocery stores. It is rumored they are no longer in operation."
    ],    
    image: calfreshvikon,
    alt: "Front entrance of CAL Fresh Vikon"
  },
];

//to add more stores add more imports and more elements to array

export default function Vikon() {
  const [selectedId, setSelectedId] = useState("");

  const selectedStore = stores.find(
    (store) => store.id === selectedId
  );

  return (
    <main>
      <h1>Vikon Farms</h1>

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