interface BenefitCardProps {
  icon: string
  title: string
  description: string
}

export function BenefitCard({ icon, title, description }: BenefitCardProps) {
  return (
    <div className="bg-muted rounded-lg p-6 md:p-8 flex flex-col gap-4 h-full">
      <div className="text-5xl">{icon}</div>
      <h3 className="font-bold text-lg text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}
