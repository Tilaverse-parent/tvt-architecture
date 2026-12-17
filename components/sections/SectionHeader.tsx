import styles from './SectionHeader.module.css'

interface SectionHeaderProps {
  id: string
  label: string
  title: React.ReactNode
  desc: string
  centered?: boolean
}

export default function SectionHeader({ id, label, title, desc, centered }: SectionHeaderProps) {
  return (
    <div className={`${styles.wrap} ${centered ? styles.centered : ''}`}>
      <div className="section-label">{label}</div>
      <h2 className="section-title" id={`${id}-heading`}>
        {title}
      </h2>
      <p className="section-desc">{desc}</p>
    </div>
  )
}
