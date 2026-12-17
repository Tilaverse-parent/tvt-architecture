'use client'

import { useState } from 'react'
import { ARCH_LAYERS } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionArchitecture.module.css'

export default function SectionArchitecture() {
  const [expanded, setExpanded] = useState<string | null>(ARCH_LAYERS[0]?.id ?? null)

  return (
    <section className="section section-alt" id="architecture" aria-labelledby="architecture-heading">
      <div className="container">
        <SectionHeader
          id="architecture"
          label="02 / SYSTEM ARCHITECTURE"
          title={<>Five layers. <span className="accent">One trust path.</span></>}
          desc="A practical map from settlement infrastructure to user-facing services. This five-part presentation separates identity and validation; Whitepaper V2 groups the system into four broader layers. The recommended MVP direction is one established EVM Layer 2, but this is not approved architecture; every target still needs a specification and evidence."
        />

        <div className={styles.stack}>
          {ARCH_LAYERS.map(layer => {
            const isOpen = expanded === layer.id
            return (
              <article className={`${styles.layer} ${isOpen ? styles.open : ''}`} key={layer.id}>
                <button
                  id={`${layer.id}-trigger`}
                  className={styles.trigger}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${layer.id}-panel`}
                  onClick={() => setExpanded(isOpen ? null : layer.id)}
                >
                  <span className={styles.layerCode}>{layer.num}</span>
                  <span className={styles.titleGroup}>
                    <span className={styles.layerTitle}>{layer.name}</span>
                    <span className={styles.badge} style={{ color: layer.color, borderColor: `${layer.color}55` }}>
                      {layer.badge}
                    </span>
                  </span>
                  <span className={styles.layerDesc}>{layer.desc}</span>
                  <span className={styles.toggle} aria-hidden="true">{isOpen ? '−' : '+'}</span>
                </button>

                <div
                  className={styles.panel}
                  id={`${layer.id}-panel`}
                  role="region"
                  aria-labelledby={`${layer.id}-trigger`}
                  hidden={!isOpen}
                >
                  <div className={styles.components}>
                    {layer.components.map((component, index) => (
                      <div className={styles.component} key={component.name}>
                        <span className={styles.componentNum}>{String(index + 1).padStart(2, '0')}</span>
                        <div>
                          <h3>{component.name}</h3>
                          <p>{component.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <p className={styles.hint}>Select a layer to inspect its components and open decisions.</p>
      </div>
    </section>
  )
}
