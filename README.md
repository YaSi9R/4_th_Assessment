# Travel Deals Landing Page - Frontend Assessment

A modern travel booking landing page built with **Next.js 16**, **TailwindCSS**, **Shadcn/UI**, and **TypeScript**. All dynamic content is served from internal API routes.

## Project Overview

This project recreates a travel deals landing page with the following key features:

- **Hero Section** - Featured travel deals campaign
- **Featured Tours Grid** - 4 highlighted travel packages with pricing
- **Community Features** - 3 key value propositions
- **Popular Destinations** - 4+ destination cards with image overlays
- **Why Travel Section** - 6 benefit cards explaining company values

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: TailwindCSS v4
- **UI Components**: Shadcn/UI
- **Language**: TypeScript
- **Icons**: Lucide React (+ emojis for benefit cards)

## Project Structure

\`\`\`
├── app/
│   ├── api/                    # API routes serving all data
│   │   ├── tours/route.ts      # Featured tours data
│   │   ├── features/route.ts   # Community features
│   │   ├── destinations/route.ts # Popular destinations
│   │   └── benefits/route.ts   # Why travel benefits
│   ├── globals.css             # Design tokens and theme
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Main landing page
├── components/
│   ├── tour-card.tsx           # Individual tour display
│   ├── destination-card.tsx    # Destination card with overlay
│   ├── benefit-card.tsx        # Benefit/feature card
│   ├── feature-box.tsx         # Community feature box
│   └── ui/                     # Shadcn UI components
├── public/                     # Static images
└── package.json
\`\`\`

## Data Structure & Reasoning

### Tours API (`/app/api/tours`)

**Data Model:**
\`\`\`typescript
{
  id: string           // Unique identifier
  image: string        // Image path from /public
  category: string     // Tour type (MARINE, ACTIVE, SAFARI, etc.)
  title: string        // Tour name
  location: string     // Destination country
  duration: number     // Number of days
  durationUnit: string // "days" or other units
  originalPrice: number // List price (for strikethrough)
  salePrice: number    // Sale/discount price
  dates: string        // Availability dates
  link: string         // Tour detail page link
}
\`\`\`

**Reasoning:**
- Separate `originalPrice` and `salePrice` to highlight Black Friday discounts
- `category` enables filtering tours by activity type
- `duration` and `durationUnit` are key booking decision factors
- `dates` shows availability at a glance

### Features API (`/app/api/features`)

**Data Model:**
\`\`\`typescript
{
  id: string           // Unique identifier
  icon: string         // Emoji or icon representation
  title: string        // Feature/value proposition
  description: string  // Additional context (optional)
}
\`\`\`

**Reasoning:**
- Compact 3-feature section highlighting company mission
- Icon+text format maximizes visual impact
- Used in "Small group adventures" section

### Destinations API (`/app/api/destinations`)

**Data Model:**
\`\`\`typescript
{
  id: string           // Unique identifier
  name: string         // Destination name
  image: string        // Background image path
}
\`\`\`

**Reasoning:**
- Minimal structure for image-focused cards
- Name overlayed on image creates compelling visual
- Expandable for future details (description, coordinates, etc.)

### Benefits API (`/app/api/benefits`)

**Data Model:**
\`\`\`typescript
{
  id: string           // Unique identifier
  icon: string         // Emoji or icon representation
  title: string        // Benefit heading
  description: string  // Detailed explanation
}
\`\`\`

**Reasoning:**
- 6-card grid explaining company's unique selling points
- Emojis provide instant visual recognition
- Descriptions build customer confidence
- Easily expandable for more benefits

## Component Architecture

### TourCard
- Displays individual tour with image, category badge, pricing, duration
- Shows original/sale pricing with strikethrough effect
- Links to detailed tour page
- Fallback image on load error

### DestinationCard
- Image-focused design with overlay text
- Dark gradient overlay ensures text readability
- Hover effect scales image for interactivity

### BenefitCard
- Icon (emoji) + text layout
- Light background with rounded corners
- Flexible for varying content lengths

### FeatureBox
- Centered icon + title design
- Used for community mission statements
- Optional description field

## API Routes

All endpoints return JSON data and support GET requests:

- `GET /api/tours` - Returns array of featured tours
- `GET /api/features` - Returns array of community features
- `GET /api/destinations` - Returns array of destinations
- `GET /api/benefits` - Returns array of benefits

No authentication or query parameters required in this assessment.

## Design System

### Color Palette
- **Primary**: Purple (`oklch(0.28 0.174 283.991)`) - Brand color
- **Muted**: Light lavender (`oklch(0.95 0.02 283.991)`) - Section backgrounds
- **Foreground**: Dark (`oklch(0.145 0 0)`) - Text
- **Background**: White (`oklch(1 0 0)`)

### Typography
- **Font**: Geist (sans-serif)
- **Headings**: Bold, up to 6xl on desktop
- **Body**: Regular weight with 1.4-1.6 line height

### Responsive Breakpoints
- Mobile: Base styles
- Tablet: `md:` prefix (768px)
- Desktop: `lg:` prefix (1024px)

## Features Implemented

 Responsive design (mobile, tablet, desktop)
 All content from API routes
 TailwindCSS for styling
 Shadcn/UI components (Button, Card utilities)
 TypeScript for type safety
 Image optimization with fallbacks
 Semantic HTML structure
 Proper spacing and typography hierarchy

## Optional Enhancements

These features could be added as extensions:

- [ ] i18n support with `next-intl` or `next-i18next`
- [ ] Language switcher component
- [ ] Search/filter functionality for tours
- [ ] Tour detail pages
- [ ] Newsletter signup form
- [ ] Contact/support section
- [ ] Customer testimonials carousel
- [ ] Mobile menu hamburger navigation

## Running Locally

\`\`\`bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# Visit http://localhost:3000
\`\`\`

## Deployment

Deploy to Vercel:

\`\`\`bash
# Using Vercel CLI
vercel deploy

# Or connect GitHub repository to Vercel dashboard
\`\`\`

All API routes work automatically in production.

## Assumptions Made

1. **Static data** - API routes return hardcoded data for this assessment
2. **Image paths** - Public images stored in `/public` directory
3. **No authentication** - Open API routes (suitable for public landing page)
4. **Single currency** - All prices displayed in USD
5. **No form submission** - CTA buttons don't process orders in this demo
6. **No database** - Data served from route handlers (easily adaptable to database)

## Future Improvements

To make this production-ready:

1. Connect to real booking database (Supabase, PostgreSQL, etc.)
2. Add search and filter capabilities
3. Implement booking/cart functionality
4. Add user authentication
5. Create admin dashboard for content management
6. Add analytics tracking
7. Implement caching strategies
8. Add error boundaries and monitoring
