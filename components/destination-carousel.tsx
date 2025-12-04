"use client"

import { useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DestinationCard } from "./destination-card"
import { DestinationCardSkeleton } from "./destination-card-skeleton"

interface Destination {
  id: string
  name: string
  image: string
}

interface DestinationCarouselProps {
  destinations: Destination[]
  isLoading?: boolean
}

export function DestinationCarousel({ destinations, isLoading }: DestinationCarouselProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
      setTimeout(checkScroll, 300)
    }
  }

  if (isLoading) {
    return (
      <div className="flex gap-4 md:gap-5 overflow-hidden">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex-shrink-0 w-full md:w-1/2 lg:w-1/4">
            <DestinationCardSkeleton />
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="relative group">
      {/* Scroll Container - Added horizontal scrolling carousel */}
      <div
        ref={scrollContainerRef}
        onScroll={checkScroll}
        onLoad={checkScroll}
        className="flex gap-4 md:gap-5 overflow-x-auto scroll-smooth pb-2 snap-x snap-mandatory"
        style={{ scrollBehavior: "smooth" }}
      >
        {destinations.map((destination) => (
          <div key={destination.id} className="flex-shrink-0 w-full md:w-1/2 lg:w-1/4 snap-start">
            <DestinationCard name={destination.name} image={destination.image} />
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      {canScrollLeft && (
        <Button
          size="icon"
          variant="ghost"
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black z-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => scroll("left")}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
      )}

      {canScrollRight && (
        <Button
          size="icon"
          variant="ghost"
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black z-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={() => scroll("right")}
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      )}
    </div>
  )
}
