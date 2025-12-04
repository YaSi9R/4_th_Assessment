import { NextResponse } from "next/server"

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

const tours: Tour[] = [
  {
    id: "1",
    image: "/red-temple-architecture-tokyo-japan.jpg",
    category: "COMPRISED",
    title: "Visit Tokyo",
    location: "Japan",
    duration: 13,
    durationUnit: "days",
    originalPrice: 300,
    salePrice: 300,
    dates: "on May 01 2026",
    link: "/tour/1",
  },
  {
    id: "2",
    image: "/antarctica-iceberg-ocean-landscape-marine.jpg",
    category: "MARINE",
    title: "Antarctica Classic in Depth",
    location: "Antarctica",
    duration: 13,
    durationUnit: "days",
    originalPrice: 8960,
    salePrice: 8250.0,
    dates: "on Dec 01 2025",
    link: "/tour/2",
  },
  {
    id: "3",
    image: "/torres-del-paine-lake-mountains-chile-active.jpg",
    category: "ACTIVE",
    title: "Torres del Paine - The W Trek",
    location: "Argentina",
    duration: 6,
    durationUnit: "days",
    originalPrice: 650,
    salePrice: 250.0,
    dates: "on Apr 18 2026",
    link: "/tour/3",
  },
  {
    id: "4",
    image: "/serengeti-safari-giraffes-african-savanna.jpg",
    category: "SAFARI",
    title: 'Serengeti to Victoria Falls Over "Stars & Spices"',
    location: "Tanzania",
    duration: 20,
    durationUnit: "days",
    originalPrice: 840,
    salePrice: 248.0,
    dates: "on Dec 2025",
    link: "/tour/4",
  },
]

export async function GET() {
  return NextResponse.json(tours)
}
