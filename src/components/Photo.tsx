interface Props { size?: number; priority?: boolean; className?: string }

export default function Photo({ size = 320, priority = false, className = '' }: Props) {
  return (
    <picture>
      <source srcSet="/profile.webp" type="image/webp" />
      <img
        src="/profile.jpg"
        alt="Portrait of Marri Kushwanth, Computer Science student and developer"
        width={size}
        height={size}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`aspect-square w-full rounded-2xl object-cover ${className}`}
      />
    </picture>
  )
}
