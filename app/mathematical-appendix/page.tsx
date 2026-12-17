import type { Metadata } from 'next'
import LongformLayout, { type TocItem } from '@/components/LongformLayout'
import styles from '@/components/LongformContent.module.css'
import { MODEL_ASSUMPTIONS, MODEL_BASELINE, MODEL_FORMULAS, MODEL_SCENARIOS } from '@/lib/model'

export const metadata: Metadata = {
  title: 'TVT Mathematical Model — Assumptions & Scenarios',
  description: 'The TVT mathematical appendix, its assumptions and formulas, and a transparent translation of its ten-year scenarios to the selected fixed-supply design.',
}

const TOC: TocItem[] = [
  { id: 'scope', label: 'Scope & interpretation' },
  { id: 'assumptions', label: 'Model assumptions' },
  { id: 'equations', label: 'Equations' },
  { id: 'source-scenarios', label: 'Appendix scenarios' },
  { id: 'reference-translation', label: 'TVT baseline translation' },
  { id: 'velocity', label: 'Velocity & supply policy' },
  { id: 'limits', label: 'Reading the model' },
  { id: 'glossary', label: 'Glossary' },
]

const number = new Intl.NumberFormat('en-US')
const precise = new Intl.NumberFormat('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 4 })
const tvt = (value: number) => `${number.format(Math.round(value))} TVT`

const scenarios = MODEL_SCENARIOS.map(scenario => {
  const releaseFromPool = scenario.appendixSupplyAtYear10 - MODEL_BASELINE.sourceAppendixInitialSupply
  const circulatingSupply = MODEL_BASELINE.initialCirculation + releaseFromPool
  const availableCommunityPool = MODEL_BASELINE.communityPool - releaseFromPool
  const monthlyTransactionValue = scenario.activeUsersAtYear10
    * MODEL_BASELINE.transactionsPerUserPerMonth
    * MODEL_BASELINE.averageTransactionValue
  const effectiveSupply = circulatingSupply * (1 - MODEL_BASELINE.stakedShare)
  const referenceVelocity = monthlyTransactionValue / effectiveSupply

  return {
    ...scenario,
    releaseFromPool,
    circulatingSupply,
    availableCommunityPool,
    monthlyTransactionValue,
    effectiveSupply,
    referenceVelocity,
  }
})

const maxUsers = Math.max(...scenarios.map(scenario => scenario.activeUsersAtYear10))
const maxSourceVelocity = Math.max(...scenarios.map(scenario => scenario.appendixVelocityAtYear10))
const maxReferenceVelocity = Math.max(...scenarios.map(scenario => scenario.referenceVelocity))

export default function MathematicalAppendixPage() {
  return (
    <LongformLayout
      eyebrow="TIMEVAULT TOKEN · MATHEMATICAL MODEL"
      title="The assumptions behind the scenarios."
      summary="A readable companion to the TVT mathematical appendix: adoption, activity-linked rewards, transaction value, fee burns and velocity—translated carefully to the selected 1B capped-supply reference design."
      toc={TOC}
    >
      <section id="scope" className={styles.section} aria-labelledby="scope-title">
        <span className={styles.eyebrow}>01 · SCOPE & INTERPRETATION</span>
        <h2 id="scope-title">A transparent design model, not a forecast.</h2>
        <p className={styles.sectionIntro}>
          The source appendix presents ten-year adoption, supply and velocity scenarios using a 100M TVT starting point. The project reference design uses 150M initial circulation and a 1B maximum supply. This page preserves the appendix’s reported scenario endpoints, then shows a separate, explicitly derived translation to the selected baseline.
        </p>
        <div className={styles.grid2}>
          <article className={`${styles.card} ${styles.cardGold}`}>
            <h3>What the figures show</h3>
            <p>Illustrative relationships between active users, transaction value, circulating supply and an assumed staking share.</p>
          </article>
          <article className={`${styles.card} ${styles.cardBlue}`}>
            <h3>What they do not show</h3>
            <p>Observed adoption, network performance, token price, investment return or a validated business forecast.</p>
          </article>
        </div>
      </section>

      <section id="assumptions" className={styles.section} aria-labelledby="assumptions-title">
        <span className={styles.eyebrow}>02 · INPUTS</span>
        <h2 id="assumptions-title">Two starting points, clearly separated.</h2>
        <p>The 100M figure below belongs to the supplied simulation example. It is not used as the TVT launch supply in this reference design.</p>
        <div className={styles.statGrid}>
          <div className={styles.stat}><span className={styles.statValue}>1B</span><span className={styles.statLabel}>Maximum supply in the selected TVT design</span></div>
          <div className={styles.stat}><span className={styles.statValue}>150M</span><span className={styles.statLabel}>Initial circulation in the selected TVT design</span></div>
          <div className={styles.stat}><span className={styles.statValue}>10 years</span><span className={styles.statLabel}>Horizon shown in the source appendix</span></div>
        </div>
        <dl className={styles.definitionList}>
          {MODEL_ASSUMPTIONS.map(assumption => (
            <div key={assumption.symbol}>
              <dt>{assumption.symbol} · {assumption.value}</dt>
              <dd>{assumption.description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="equations" className={styles.section} aria-labelledby="equations-title">
        <span className={styles.eyebrow}>03 · MODEL STRUCTURE</span>
        <h2 id="equations-title">From adoption to transaction activity.</h2>
        <div className={styles.grid2}>
          {MODEL_FORMULAS.map(formula => (
            <article className={styles.card} key={formula.name}>
              <h3>{formula.name}</h3>
              <div className={styles.formula}>{formula.expression}</div>
              <p>{formula.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="source-scenarios" className={styles.section} aria-labelledby="source-scenarios-title">
        <span className={styles.eyebrow}>04 · SOURCE APPENDIX RESULTS</span>
        <h2 id="source-scenarios-title">The published ten-year endpoints.</h2>
        <p className={styles.sectionIntro}>
          These are the scenario labels and rounded endpoint values shown in the supplied appendix. Its published monthly-velocity values are retained here for context and are not a market-price measure.
        </p>
        <div className={styles.chartCard}>
          <h3>Active users at year ten</h3>
          <p>Scenario endpoints shown in the source appendix.</p>
          <div className={styles.chartBars}>
            {scenarios.map(scenario => (
              <div className={styles.chartRow} key={scenario.name}>
                <span>{scenario.name}</span>
                <div className={styles.chartTrack} aria-hidden="true"><span style={{ width: `${(scenario.activeUsersAtYear10 / maxUsers) * 100}%` }} /></div>
                <strong>{precise.format(scenario.activeUsersAtYear10 / 1_000_000)}M</strong>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th>Scenario</th><th>Source label</th><th>Active users · year 10</th><th>Appendix supply · year 10</th><th>Appendix monthly velocity</th></tr></thead>
            <tbody>
              {scenarios.map(scenario => (
                <tr key={scenario.name}>
                  <td><strong>{scenario.name}</strong></td>
                  <td>{scenario.sourceName}</td>
                  <td>{number.format(scenario.activeUsersAtYear10)}</td>
                  <td>{tvt(scenario.appendixSupplyAtYear10)}</td>
                  <td>{scenario.appendixVelocityAtYear10.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={`${styles.callout} ${styles.calloutBlue}`}>
          <p><strong>Source basis:</strong> the appendix begins at 100,000,000 TVT and reports end supplies of approximately 100.19M, 100.53M and 101.75M after ten years. Those figures are distinct from the selected 1B maximum-supply design.</p>
        </div>
      </section>

      <section id="reference-translation" className={styles.section} aria-labelledby="reference-translation-title">
        <span className={styles.eyebrow}>05 · SELECTED TVT BASELINE</span>
        <h2 id="reference-translation-title">Translate activity into capped-pool releases.</h2>
        <p className={styles.sectionIntro}>
          The selected design allocates the full 1B maximum supply at genesis and does not mint additional TVT later. For this comparison, each appendix net supply increase is treated as an equivalent release from the 400M Community & Skill-to-Earn pool, starting from 150M circulating TVT. Because the appendix does not separate gross rewards from fee burns in its endpoint table, this is an arithmetic-only translation—not the original reward schedule, a fresh simulation or a forecast.
        </p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th>Scenario</th><th>Net change mapped to pool</th><th>Illustrative circulating supply</th><th>Illustrative pool balance</th><th>Monthly transaction value</th><th>Effective supply · 70%</th><th>Recomputed monthly velocity</th></tr></thead>
            <tbody>
              {scenarios.map(scenario => (
                <tr key={scenario.name}>
                  <td><strong>{scenario.name}</strong></td>
                  <td>{tvt(scenario.releaseFromPool)}</td>
                  <td>{tvt(scenario.circulatingSupply)}</td>
                  <td>{tvt(scenario.availableCommunityPool)}</td>
                  <td>{tvt(scenario.monthlyTransactionValue)}</td>
                  <td>{tvt(scenario.effectiveSupply)}</td>
                  <td>{scenario.referenceVelocity.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Transaction value is calculated from the displayed user endpoint × four transactions per month × 0.5 TVT per transaction. Effective supply is 70% of adapted circulation. Values are rounded from those displayed inputs.</p>
        <div className={`${styles.callout} ${styles.calloutTeal}`}>
          <p><strong>Fixed cap maintained:</strong> releases move already allocated TVT into circulation. The maximum supply remains {number.format(MODEL_BASELINE.maximumSupply)} TVT; released rewards are not new issuance.</p>
        </div>
      </section>

      <section id="velocity" className={styles.section} aria-labelledby="velocity-title">
        <span className={styles.eyebrow}>06 · VELOCITY & SUPPLY POLICY</span>
        <h2 id="velocity-title">A utilization ratio, not a valuation.</h2>
        <p>Monthly velocity compares transaction value over one month with effective circulating supply. Under the selected 150M initial-circulation baseline, the same activity endpoints produce lower ratios than the original 100M-start appendix because the denominator is larger.</p>
        <div className={styles.chartCard}>
          <h3>Monthly velocity using the selected TVT baseline</h3>
          <p>Derived from the rounded endpoints and assumptions in the table above.</p>
          <div className={styles.chartBars}>
            {scenarios.map(scenario => (
              <div className={styles.chartRow} key={scenario.name}>
                <span>{scenario.name}</span>
                <div className={styles.chartTrack} aria-hidden="true"><span style={{ width: `${(scenario.referenceVelocity / maxReferenceVelocity) * 100}%` }} /></div>
                <strong>{scenario.referenceVelocity.toFixed(4)}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.chartCard}>
          <h3>Appendix-published monthly velocity</h3>
          <p>As reported for the original 100M-start scenarios; distinct from the recomputed 150M-baseline values.</p>
          <div className={styles.chartBars}>
            {scenarios.map(scenario => (
              <div className={styles.chartRow} key={scenario.name}>
                <span>{scenario.name}</span>
                <div className={styles.chartTrack} aria-hidden="true"><span style={{ width: `${(scenario.appendixVelocityAtYear10 / maxSourceVelocity) * 100}%` }} /></div>
                <strong>{scenario.appendixVelocityAtYear10.toFixed(4)}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.callout}>
          <p><strong>Burn treatment:</strong> TVT burns 2% of protocol fees. Because the appendix scenarios do not provide fee volumes, that burn is not added to the scenario calculations above. Burns reduce actual outstanding supply and never authorize replacement minting.</p>
        </div>
      </section>

      <section id="limits" className={styles.section} aria-labelledby="limits-title">
        <span className={styles.eyebrow}>07 · READING THE MODEL</span>
        <h2 id="limits-title">Keep assumptions visible.</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th>Model element</th><th>How to interpret it</th></tr></thead>
            <tbody>
              <tr><td><strong>Adoption curve</strong></td><td>The appendix shows logistic-curve charts and endpoints, but not the K, r and t₀ parameters needed to reproduce the full path.</td></tr>
              <tr><td><strong>Scenario outputs</strong></td><td>These are illustrative model outputs; no observed user or transaction data is supplied to validate them.</td></tr>
              <tr><td><strong>Supply pathway</strong></td><td>The source model describes activity-linked issuance. This website uses capped-pool transfers to remain consistent with the selected fixed maximum supply.</td></tr>
              <tr><td><strong>Fee burn</strong></td><td>A burn rate alone is insufficient to calculate a token amount; fee volumes and the fee denomination are also needed.</td></tr>
              <tr><td><strong>Price proxy</strong></td><td>The source equation does not define its demand input, and its graphic repeats the transaction-value/effective-supply ratio. It is not shown as a price or forecast.</td></tr>
              <tr><td><strong>Work-rate examples</strong></td><td>Rate factors are illustrative discussion aids. Parties agree the scope, acceptance criteria and payment for each task.</td></tr>
            </tbody>
          </table>
        </div>
        <div className={`${styles.callout} ${styles.calloutGold}`}>
          <p><strong>Design-stage disclosure:</strong> no calculation on this page demonstrates a live network, market price, guaranteed yield, audited contract or realized adoption outcome.</p>
        </div>
      </section>

      <section id="glossary" className={styles.section} aria-labelledby="glossary-title">
        <span className={styles.eyebrow}>08 · GLOSSARY</span>
        <h2 id="glossary-title">Key terms.</h2>
        <dl className={styles.definitionList}>
          <div><dt>Active user · A(t)</dt><dd>An assumed person participating in the modeled period.</dd></div>
          <div><dt>Circulating supply</dt><dd>TVT treated as available for transfers and use, excluding unreleased allocation pools.</dd></div>
          <div><dt>Effective supply</dt><dd>The modeled circulating balance after applying the assumed staking share.</dd></div>
          <div><dt>Monthly velocity</dt><dd>Monthly transaction value divided by effective supply.</dd></div>
          <div><dt>Pool release</dt><dd>A transfer from an allocated, capped reward pool into circulation.</dd></div>
          <div><dt>TVT</dt><dd>TimeVault Token, the utility and settlement token in this reference design.</dd></div>
        </dl>
      </section>
    </LongformLayout>
  )
}
