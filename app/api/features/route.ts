import { NextResponse } from "next/server"

interface Feature {
  id: string
  icon: string
  title: string
  description: string
}

const features: Feature[] = [
  {
    id: "1",
    icon: "🏢",
    title: "Building community and redefining travel since 1950.",
    description: "",
  },
  {
    id: "2",
    icon: "🌍",
    title: "For every traveller. On every continent. Yup, even Antarctica.",
    description: "",
  },
  {
    id: "3",
    icon: "❤️",
    title: "Uplifting communities everywhere we go. Period.",
    description: "",
  },
]

export async function GET() {
  return NextResponse.json(features)
}
