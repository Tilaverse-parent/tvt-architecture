'use client'

import { useInView } from '@/lib/useInView'
import { TOKEN_SLICES } from '@/lib/data'
import SectionHeader from './SectionHeader'
import styles from './SectionTokenomics.module.css'

export default function SectionTokenomics() {
  const { ref, inView } = useInView()

  return (
    <section className="section" id="tokenomics">
      <div className="container">
        <SectionHeader
          label="Section 05"
          title={<>Tokenomics <span className="accent">Architecture</span></>}
          desc="1,000,000,000 TVT. Fixed supply. Productivity-backed emissions. Deflationary burn mechanics. Token value rises structurally as global productivity grows and circulating supply permanently shrinks."
        />

        <div ref={ref} className={`${inView ? 'visible' : ''} fade-up`}>
          {/* Stacked bar */}
          <div className={styles.bar}>
            {TOKEN_SLICES.map((s, i) => (
              <div
                key={i}
                className={styles.barSeg}
                style={{ flex: s.pct, background: s.color }}
                title={`${s.label}: ${s.pct}%`}
              />
            ))}
          </div>

          {/* Allocation grid */}
          <div className={styles.grid}>
            {TOKEN_SLICES.map((s, i) => (
              <div key={i} className={styles.slice} style={{ '--c': s.color } as React.CSSProperties}>
                <div className={styles.sliceAccent} style={{ background: s.color }} />
                <div className={styles.slicePct} style={{ color: s.color }}>{s.pct}%</div>
                <div className={styles.sliceName}>{s.label}</div>
                <p className={styles.sliceDesc}>{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Supply mechanics */}
          <div className={styles.mechanics}>
            <div className={styles.mechCard}>
              <div className={styles.mechIcon}>📊</div>
              <div className={styles.mechTitle}>Fixed Supply Cap</div>
              <div className={styles.mechVal}>1,000,000,000 TVT</div>
              <p className={styles.mechDesc}>Hard-capped. No additional minting ever possible. Scarcity is guaranteed at the protocol level — not by policy, but by immutable smart contract.</p>
            </div>
            <div className={styles.mechCard}>
              <div className={styles.mechIcon}>🚀</div>
              <div className={styles.mechTitle}>Initial Circulating Supply</div>
              <div className={styles.mechVal}>15% at Launch</div>
              <p className={styles.mechDesc}>Gradual unlock schedule prevents inflationary shocks. New tokens enter circulation only through validated skill-to-earn activity, staking rewards, and milestone-based ecosystem releases.</p>
            </div>
            <div className={styles.mechCard}>
              <div className={styles.mechIcon}>🔥</div>
              <div className={styles.mechTitle}>Deflationary Burn Rate</div>
              <div className={styles.mechVal}>Every Transaction</div>
              <p className={styles.mechDesc}>A percentage of every transaction fee and every fraud penalty is permanently burned. As adoption grows, burn volume exceeds new emissions — creating structural supply compression over time.</p>
            </div>
            <div className={styles.mechCard}>
              <div className={styles.mechIcon}>💎</div>
              <div className={styles.mechTitle}>Staking Lock Rate</div>
              <div className={styles.mechVal}>8–22% APY Target</div>
              <p className={styles.mechDesc}>Tiered APY based on lock period and skill contribution. High lock rates reduce circulating supply, dampening speculative volatility and aligning reward with long-term network commitment.</p>
            </div>
          </div>

          {/* Formula box */}
          <div className={styles.formulaBox}>
            <div className={styles.formulaLabel}>Core Economic Formulas</div>
            <div className={styles.formulas}>
              <div className={styles.formula}>
                <span className={styles.fv}>TVT_earned</span>
                <span className={styles.fo}> = </span>
                <span className={styles.fp}>(Validated_Work_Units × Skill_Weight × DPO_Rate)</span>
                <span className={styles.fo}> / </span>
                <span className={styles.fp}>Epoch_Adjustment</span>
                <span className={styles.fc}>{' '}// Skill-to-Earn emission — decays over epochs</span>
              </div>
              <div className={styles.formula}>
                <span className={styles.fv}>Burned_TVT</span>
                <span className={styles.fo}> = </span>
                <span className={styles.fp}>α × Transaction_Fees</span>
                <span className={styles.fo}> + </span>
                <span className={styles.fp}>β × Fraud_Penalties</span>
                <span className={styles.fc}>{' '}// α, β = DAO-governed parameters</span>
              </div>
              <div className={styles.formula}>
                <span className={styles.fv}>Annual_Yield</span>
                <span className={styles.fo}> = </span>
                <span className={styles.fp}>(Reward_Pool ÷ Total_Staked)</span>
                <span className={styles.fo}> × </span>
                <span className={styles.fp}>100</span>
                <span className={styles.fc}>{' '}// Auto-adjusts with network activity</span>
              </div>
              <div className={styles.formula}>
                <span className={styles.fv}>Token_Value</span>
                <span className={styles.fo}> ↑ as </span>
                <span className={styles.fp}>Global_Productivity</span>
                <span className={styles.fo}> ↑ AND </span>
                <span className={styles.fp}>Circulating_Supply</span>
                <span className={styles.fo}> ↓</span>
                <span className={styles.fc}>{' '}// Structural appreciation</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
