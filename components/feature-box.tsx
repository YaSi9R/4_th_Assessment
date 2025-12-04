interface FeatureBoxProps {
  icon: string
  title: string
  description?: string
}

export function FeatureBox({ icon, title, description }: FeatureBoxProps) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="text-6xl">{icon}</div>
      <div>
        <p className="text-foreground font-semibold text-base leading-relaxed">{title}</p>
        {description && <p className="text-sm text-muted-foreground mt-2">{description}</p>}
      </div>
    </div>
  )
}
