export const MODEL_BASELINE = {
  maximumSupply: 1_000_000_000,
  initialCirculation: 150_000_000,
  sourceAppendixInitialSupply: 100_000_000,
  transactionsPerUserPerMonth: 4,
  averageTransactionValue: 0.5,
  monthlyReleasePerActiveUser: 0.0005,
  protocolFeeBurnRate: 0.02,
  stakedShare: 0.3,
  communityPool: 400_000_000,
  horizonYears: 10,
}

export const MODEL_ASSUMPTIONS = [
  {
    symbol: 'S₀ · source appendix',
    value: '100,000,000 TVT',
    description: 'Starting supply used in the supplied simulation; it is not the selected TVT launch baseline.',
  },
  {
    symbol: 'S₀ · TVT reference',
    value: '150,000,000 TVT',
    description: 'Selected initial circulation, equal to 15% of the 1B maximum supply.',
  },
  {
    symbol: 'τ',
    value: '4 / month',
    description: 'Average transactions per active user in the appendix example.',
  },
  {
    symbol: 'v',
    value: '0.5 TVT',
    description: 'Average transaction value used in the appendix example.',
  },
  {
    symbol: 'α',
    value: '0.0005 TVT',
    description: 'Monthly activity-based amount per active user; under the selected design it is a release from the capped Community & Skill-to-Earn pool, not new minting.',
  },
  {
    symbol: 'β',
    value: '2%',
    description: 'Selected share of protocol fees permanently burned. Fee volume is not specified in the appendix scenarios.',
  },
  {
    symbol: 's',
    value: '30%',
    description: 'Illustrative share of circulating supply staked; effective supply uses the remaining 70%.',
  },
]

export const MODEL_FORMULAS = [
  {
    name: 'Adoption',
    expression: 'A(t) = K / (1 + e^(−r(t − t₀)))',
    note: 'A logistic adoption curve. The appendix provides 10-year scenario endpoints but does not publish K, r or t₀.',
  },
  {
    name: 'Supply movement',
    expression: 'Source: ΔS_total = α × A(t) − β × Fees(t)  ·  TVT reference: ΔS_circ = min(α × A(t), pool balance) − actual burns',
    note: 'The appendix reports net supply endpoints. For comparison, this page maps each displayed net increase to an equivalent capped-pool release; gross reward release and fee burns are not separately specified in those outputs.'
  },
  {
    name: 'Monthly transaction value',
    expression: 'TxValue(t) = A(t) × τ × v',
    note: 'At the reference inputs, this equals 2 TVT of monthly transaction value per active user.',
  },
  {
    name: 'Fee burn',
    expression: 'Burn(t) = β × ProtocolFees(t)',
    note: 'The 2% burn applies to protocol fees, not to gross transaction value. Fee data is not provided for the scenario table.',
  },
  {
    name: 'Effective supply',
    expression: 'S_eff(t) = S_circ(t) × (1 − s)',
    note: 'With 30% staked, the model treats 70% of circulating supply as effective supply.',
  },
  {
    name: 'Monthly velocity',
    expression: 'V(t) = TxValue(t) / S_eff(t)',
    note: 'A utilization ratio for the illustrative scenario, not a token-price estimate.',
  },
  {
    name: 'Appendix price proxy',
    expression: 'P_proxy(t) = Demand_TVT(t) / S_eff(t)',
    note: 'Demand_TVT is not defined or calibrated in the appendix. Its charts use the transaction-value ratio already labelled as velocity, so this guide does not present it as a price.',
  },
]

export const MODEL_SCENARIOS = [
  {
    name: 'Cautious',
    sourceName: 'Pessimistic',
    activeUsersAtYear10: 9_991_149,
    appendixSupplyAtYear10: 100_187_441,
    appendixVelocityAtYear10: 0.2845372908955419,
  },
  {
    name: 'Base',
    sourceName: 'Baseline',
    activeUsersAtYear10: 24_998_677,
    appendixSupplyAtYear10: 100_527_731,
    appendixVelocityAtYear10: 0.7111764324750425,
  },
  {
    name: 'High adoption',
    sourceName: 'Optimistic',
    activeUsersAtYear10: 44_987_195,
    appendixSupplyAtYear10: 101_753_362,
    appendixVelocityAtYear10: 1.2657964222871216,
  },
]
