interface DestinationCardProps {
  name: string
  image: string
}

export function DestinationCard({ name, image }: DestinationCardProps) {
  return (
    <div className="relative h-56 rounded-lg overflow-hidden group cursor-pointer shadow-md hover:shadow-lg transition-shadow">
      <img
        src={image || "/placeholder.svg"}
        alt={name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        onError={(e) => {
          e.currentTarget.src = "/diverse-travel-destinations.png"
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 group-hover:to-black/60 transition-colors"></div>

      {/* Destination text */}
      <h3 className="absolute inset-0 flex items-end justify-start p-4 text-white font-bold text-2xl">{name}</h3>
    </div>
  )
}
