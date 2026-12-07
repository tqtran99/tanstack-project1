import type { HouseRow } from '../server/houses';

export function HouseCard({ house }: { house: HouseRow }) {
  return (
    <div className="bg-stone-900/80 backdrop-blur-md rounded-xl p-6 border border-white/20 text-left text-cream">
      <h3 className="text-xl font-bold text-amber-400 mb-2">
        {house.Address}
      </h3>
      <p className="text-sm text-cream/70 mb-1">Country: {house.Country}</p>
      <p className="text-sm text-cream/80 mb-4">{house.Description}</p>
      <div className="flex justify-between items-center">
        <span className="text-xs bg-amber-900/50 text-amber-200 px-3 py-1 rounded-full">
          ID: {house.HouseID}
        </span>
      </div>
    </div>
  );
}

export function HouseList({ housesList }: { housesList: HouseRow[] }) {
  return (
    <div className="py-12 max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-cream mb-8 text-center">
        Database Houses
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {housesList.map((house) => (
          <HouseCard key={house.HouseID} house={house} />
        ))}
      </div>
    </div>
  );
}