import { NextResponse } from "next/server"

interface Destination {
  id: string
  name: string
  image: string
}

const destinations: Destination[] = [
  {
    id: "1",
    name: "Antarctica",
    image: "/penguin-antarctica-ice-wildlife.jpg",
  },
  {
    id: "2",
    name: "Mexico",
    image: "/ancient-ruins-mexico-mayan-culture.jpg",
  },
  {
    id: "3",
    name: "Peru",
    image: "/machu-picchu-peru-mountain-landscape.jpg",
  },
  {
    id: "4",
    name: "Scotland",
    image: "/scottish-highlands-valley-green-landscape.jpg",
  },
]

export async function GET() {
  return NextResponse.json(destinations)
}
