import TVTSymbol from '../ui/TVTSymbol'
import styles from './SectionHeader.module.css'

interface SectionHeaderProps {
  label: string
  title: React.ReactNode
  desc: string
  centered?: boolean
}

export default function SectionHeader({ label, title, desc, centered }: SectionHeaderProps) {
  return (
    <div className={`${styles.wrap} ${centered ? styles.centered : ''}`}>
      <div className="section-label">{label}</div>
      <h2 className="section-title">
        <TVTSymbol size={26} variant="section" className={styles.titleIcon} />
        {title}
      </h2>
      <p className="section-desc">{desc}</p>
    </div>
  )
}
