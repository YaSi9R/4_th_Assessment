import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar, MapPin } from "lucide-react"

interface TourCardProps {
  image: string
  category: string
  title: string
  location: string
  duration: number
  durationUnit: string
  originalPrice: number
  salePrice: number
  dates: string
}

export function TourCard({
  image,
  category,
  title,
  location,
  duration,
  durationUnit,
  originalPrice,
  salePrice,
  dates,
}: TourCardProps) {
  const priceDisplay = `From $${(originalPrice / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} $${(salePrice / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`

  return (
    <div className="flex flex-col gap-4">
      {/* Tour Image */}
      <div className="relative h-64 rounded-lg overflow-hidden bg-muted flex-shrink-0">
        <img
          src={image || "/placeholder.svg?height=256&width=400&query=travel destination"}
          alt={title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = "/diverse-travel-destinations.png"
          }}
        />
        <span className="absolute top-3 left-3 text-xs font-bold text-white bg-primary px-3 py-1 rounded uppercase">
          {category}
        </span>
      </div>

      {/* Tour Details */}
      <div className="flex flex-col gap-3">
        {/* Title */}
        <h3 className="font-bold text-base leading-snug text-foreground">{title}</h3>

        {/* Duration */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4 flex-shrink-0" />
          <span>
            {duration} {durationUnit}
          </span>
          <MapPin className="h-4 w-4 ml-5 flex-shrink-0" />
          <span>{location}</span>
        </div>

        

        {/* Pricing - Updated format to match design (From $X.XX $Y.YY) */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-primary">From </span>
          <span className="line-through text-xs text-muted-foreground">
            ${(originalPrice / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <span className="font-bold text-primary text-base">
            ${(salePrice / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          <p className="text-xs text-muted-foreground ml-5"> {dates}</p>
          
        </div>
        <div className="w-full bg-primary h-[0.4px]"></div>
       
        

        {/* View Tour Button */}
        <Button
          variant="link"
          className="text-primary p-0 h-auto font-semibold justify-end hover:text-primary/80"
        >
          View tour
          <ArrowRight className="ml-1 h-3 w-3" />
        </Button>
      </div>
    </div>
  )
}
