import Image from 'next/image'
import styles from './TVTLogo.module.css'

interface TVTLogoProps {
  size?: number
  className?: string
  alt?: string
  priority?: boolean
}

export default function TVTLogo({
  size = 40,
  className = '',
  alt = '',
  priority = false,
}: TVTLogoProps) {
  return (
    <span
      className={`${styles.mark} ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/tvt-logo.webp"
        alt={alt}
        width={size}
        height={size}
        sizes={`${size}px`}
        priority={priority}
        className={styles.image}
        draggable={false}
      />
    </span>
  )
}
