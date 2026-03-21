'use client'

import { useState } from 'react'
import { useInView } from '@/lib/useInView'
import { ARCH_LAYERS } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionArchitecture.module.css'

const BADGE_COLORS: Record<string, string> = {
  core: '#D4A843',
  ai: '#9B6CF5',
  proto: '#3DD9C0',
  app: '#5B8AF5',
  rev: '#4CC97E',
}

export default function SectionArchitecture() {
  const { ref, inView } = useInView()
  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <section className="section section-alt" id="architecture">
      <div className="container">
        <SectionHeader
          label="Section 02"
          title={<>The <span className="accent">5-Layer Architecture</span></>}
          desc="Every $10B platform is built on a rigorously layered system. TVT's architecture stacks five interconnected layers — each one making the layer above it more powerful, more defensible, and harder to replicate."
        />

        <div ref={ref} className={`${styles.stack} ${inView ? 'visible' : ''} fade-up`}>
          {ARCH_LAYERS.map((layer, i) => {
            const isOpen = expanded === i
            const color = BADGE_COLORS[layer.badgeColor]
            return (
              <div key={i} className={`${styles.layer} ${isOpen ? styles.layerOpen : ''}`}>
                <button
                  className={styles.layerHeader}
                  onClick={() => setExpanded(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <div className={styles.layerLeft} style={{ borderLeftColor: layer.color }}>
                    <span className={styles.layerNum}>{layer.num}</span>
                    <span className={styles.layerName} style={{ color: layer.color }}>{layer.name}</span>
                    <span
                      className={styles.layerBadge}
                      style={{ background: `${color}18`, color, border: `1px solid ${color}30` }}
                    >
                      {layer.badge}
                    </span>
                  </div>
                  <div className={styles.layerRight}>
                    <p className={styles.layerDesc}>{layer.desc}</p>
                    <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}>
                      ›
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className={styles.layerBody}>
                    <div className={styles.compGrid}>
                      {layer.components.map((c, j) => (
                        <div key={j} className={styles.comp} style={{ borderTopColor: `${color}40` }}>
                          <span className={styles.compIcon}>{c.icon}</span>
                          <div className={styles.compName}>{c.name}</div>
                          <div className={styles.compDesc}>{c.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <p className={styles.hint}>
          <span>↑</span> Click any layer to expand technical components
        </p>
      </div>
    </section>
  )
}
