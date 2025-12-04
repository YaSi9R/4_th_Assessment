"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { TourCard } from "@/components/tour-card"
import { BenefitCard } from "@/components/benefit-card"
import { FeatureBox } from "@/components/feature-box"
import { ArrowRight } from "lucide-react"
import { DestinationCarousel } from "@/components/destination-carousel"
import { TourCardSkeleton } from "@/components/tour-card-skeleton"

interface Tour {
  id: string
  image: string
  category: string
  title: string
  location: string
  duration: number
  durationUnit: string
  originalPrice: number
  salePrice: number
  dates: string
  link: string
}

interface Feature {
  id: string
  icon: string
  title: string
  description: string
}

interface Destination {
  id: string
  name: string
  image: string
}

interface Benefit {
  id: string
  icon: string
  title: string
  description: string
}

export default function Home() {
  const [tours, setTours] = useState<Tour[]>([])
  const [features, setFeatures] = useState<Feature[]>([])
  const [destinations, setDestinations] = useState<Destination[]>([])
  const [benefits, setBenefits] = useState<Benefit[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [toursRes, featuresRes, destinationsRes, benefitsRes] = await Promise.all([
          fetch("/api/tours"),
          fetch("/api/features"),
          fetch("/api/destinations"),
          fetch("/api/benefits"),
        ])

        if (!toursRes.ok || !featuresRes.ok || !destinationsRes.ok || !benefitsRes.ok) {
          throw new Error("Failed to fetch data")
        }

        const [toursData, featuresData, destinationsData, benefitsData] = await Promise.all([
          toursRes.json(),
          featuresRes.json(),
          destinationsRes.json(),
          benefitsRes.json(),
        ])

        console.log("[v0] Tours data:", toursData)
        console.log("[v0] Features data:", featuresData)
        console.log("[v0] Destinations data:", destinationsData)
        console.log("[v0] Benefits data:", benefitsData)

        setTours(toursData)
        setFeatures(featuresData)
        setDestinations(destinationsData)
        setBenefits(benefitsData)
      } catch (err) {
        console.error("[v0] Error fetching data:", err)
        setError(err instanceof Error ? err.message : "Unknown error")
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <main className="bg-background text-foreground min-h-screen">
        <div className="flex items-center justify-center py-20">
          <p className="text-lg text-muted-foreground">Loading travel experiences...</p>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="bg-background text-foreground min-h-screen">
        <div className="flex items-center justify-center py-20">
          <p className="text-lg text-destructive">Error: {error}</p>
        </div>
      </main>
    )
  }

  return (
    <main className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8 mb-12">
            <div className="flex-1">
              <p className="text-sm font-bold text-primary mb-2">Black Friday travel deals</p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight">
                <span className="text-balance">Our biggest sale of the year</span>
              </h1>
            </div>
            <Button className="w-fit bg-primary text-primary-foreground hover:bg-primary/90 border border-primary shrink-0">
              Shop the deals
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Tours Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading ? (
              Array.from({ length: 4 }).map((_, i) => <TourCardSkeleton key={i} />)
            ) : tours.length > 0 ? (
              tours.map((tour) => (
                <TourCard
                  key={tour.id}
                  image={tour.image}
                  category={tour.category}
                  title={tour.title}
                  location={tour.location}
                  duration={tour.duration}
                  durationUnit={tour.durationUnit}
                  originalPrice={tour.originalPrice}
                  salePrice={tour.salePrice}
                  dates={tour.dates}
                />
              ))
            ) : (
              <p className="text-muted-foreground">No tours available</p>
            )}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="px-4 md:px-6 lg:px-8 py-16 md:py-20 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm font-bold text-primary mb-3">Why travel with G Adventures</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight">
              <span className="text-balance">Small group adventures that bring the world closer</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {features.length > 0 ? (
              features.map((feature) => (
                <FeatureBox
                  key={feature.id}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))
            ) : (
              <p className="text-muted-foreground">No features available</p>
            )}
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section className="px-4 md:px-6 lg:px-8 py-16 md:py-20 lg:py-24 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm font-bold text-primary mb-3">Popular Destinations</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight">
              <span className="text-balance">Bucket list meets bold discoveries</span>
            </h2>
          </div>

          <DestinationCarousel destinations={destinations} isLoading={loading} />
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-4 md:px-6 lg:px-8 py-16 md:py-20 lg:py-24 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1 max-w-3xl">
              <p className="text-sm font-bold text-primary mb-3">Why travel with G Adventures</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight">
                <span className="text-balance">Six reasons you'll love us</span>
              </h2>
            </div>
            <Button
              variant="outline"
              className="w-fit shrink-0 border-primary text-primary hover:bg-muted bg-transparent"
            >
              Learn more
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.length > 0 ? (
              benefits.map((benefit) => (
                <BenefitCard
                  key={benefit.id}
                  icon={benefit.icon}
                  title={benefit.title}
                  description={benefit.description}
                />
              ))
            ) : (
              <p className="text-muted-foreground">No benefits available</p>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
