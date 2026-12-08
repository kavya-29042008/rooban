// ===== EDIT ME: all client details and content live in this file =====
export const agent = {
  name: 'P. Roobanraj',
  title: 'LIC Insurance Advisor',
  code: '0276074J',
  branch: 'Sivagangai Branch, Madurai Division',
  city: 'Narikkudi',
  phone: '+919488875086',
  phoneText: '+91 94888 75086',
  whatsapp: '919488875086',
  officePhone: '+919842808870',
  officePhoneText: '+91 98428 08870',
  email: 'licrooban@gmail.com',
  officeEmail: 'meciyainsurancenrk@gmail.com',
  office: 'Meciya Insurance, APK Road, opposite IOB, Narikkudi, Tamil Nadu 626607',
  home: '291 South Street, Salaimarikulam, Kariyapatti, Virudhunagar 626607',
  facebook: 'https://www.facebook.com/share/1KBTLpJ6oH/',
  instagram: 'https://www.instagram.com/licrooban.raj',
  telegram: 'https://t.me/+919488875086',
  mapQuery: 'Meciya Insurance Narikkudi',
}

export const nav = ['Home', 'About', 'Achievements', 'Testimonial', 'Services', 'LIC Plans', 'Contact']
export const sectionId = (n) => n.toLowerCase().replace(' ', '-')

// Only verified numbers (from the trophies/plaques). Add years of experience / customers when confirmed.
export const stats = [
  { value: 2, suffix: '', label: 'Centurion awards (2022-23, 2023-24)' },
  { value: 101, suffix: '', label: 'Policies in the 2023-24 Centurion year' },
  { value: 50, suffix: '', label: 'Policies for Ardh Shatakveer 2024-25' },
  { value: 13, suffix: '', label: 'Trophies from LIC Madurai Division and clubs' },
]

export const awards = [
  ['t1', 'Ardh Shatakveer 2024-25'], ['t5', 'Madurai Achievers\' Club Centurion 2023-24'], ['t9', 'Madurai Achievers\' Club Centurion 2022-23'],
  ['t6', 'Centurion Star 2023-24'], ['t7', 'Star Agent of the Division'], ['t2', 'Coral Club, Sivagangai Performers Club'],
  ['t3', 'April Active Agent Trophy 2024-25'], ['t13', 'May Star Agent'], ['t8', 'June Star Trophy'],
  ['t12', 'IPL Award, December 2021'], ['t4', 'Republic Day Honour 2020'], ['t10', 'Independence Day branch-level honour'], ['t11', '68th Anniversary Insurance Week 2024'],
]

// Add real, authorised client reviews here: { name, place, text, rating }
export const testimonials = []

export const services = [
  ['ShieldCheck', 'Life Insurance Guidance', 'Choose the right cover for your family.', 'We look at your family, income and responsibilities, then match them with LIC plans that fit. You get a clear comparison of options before you decide.'],
  ['Baby', 'Child Future Planning', 'Build a fund for education and milestones.', 'Plan for your child\'s education, career and marriage with child and savings plans, started early so premiums stay comfortable.'],
  ['Landmark', 'Retirement Planning', 'Create an income for your later years.', 'Annuity and pension plans can give you a regular income after retirement. We help you choose the option, deferment period and premium.'],
  ['PiggyBank', 'Savings and Investment Guidance', 'Disciplined long-term saving.', 'Endowment and money-back style plans combine savings with life cover. Market-linked plans carry risk and returns are not guaranteed; we explain this clearly.'],
  ['RefreshCw', 'Policy Renewal Assistance', 'Never miss a premium.', 'Reminders for due dates, help with payment modes, and guidance on reviving a lapsed policy within LIC\'s rules.'],
  ['FileCheck', 'Claim Assistance', 'Support when your family needs it most.', 'Guidance on documents, forms and the process for maturity, survival and death claims, so your family is not left to work it out alone.'],
  ['Settings', 'Policy Servicing', 'Updates made simple.', 'Nominee changes, address or contact updates, loan and surrender information, and duplicate documents.'],
  ['HeartPulse', 'Financial Protection Planning', 'Cover life, health and critical illness.', 'Combine term cover with health and cancer plans so one medical event does not undo your savings.'],
]

export const cats = ['All', 'Protection', 'Savings', 'Child', 'Retirement', 'Pension', 'Investment-linked']

// Verify details with LIC brochures before publishing; update this list when LIC launches or withdraws plans.
export const plans = [
  { name: 'Jeevan Raksha', no: '894', cat: 'Protection', new: true, short: 'Pure protection for your family.',
    features: ['Non-linked, non-participating, pure risk', 'Special rates for women', 'Rebate on high sum assured', 'Optional riders'],
    elig: 'Entry age 18 to 45 years. Maturity age 33 to 60 years. Sum assured ₹5 lakh to ₹24 lakh.',
    prem: 'Single, regular or limited premium.', ben: 'Sum assured payable to the family if the life assured passes away during the policy term.' },
  { name: 'Health Shield', no: '907', cat: 'Protection', new: true, short: 'Fixed-benefit health cover for the family.',
    features: ['Daily hospital cash', 'Lump sum for major surgeries and critical illness', 'No-claim benefit', 'Optional riders'],
    elig: 'Principal insured 18 to 65 years. Children from 90 days to 20 years can be added.',
    prem: '15-year policy term with 15-year premium paying term. Premiums guaranteed through the term.', ben: 'Fixed benefits on hospitalisation, specified surgeries and critical illness, with premium waiver for other insured members after the principal insured\'s death, subject to conditions.' },
  { name: 'New Cancer Cover', no: '908', cat: 'Protection', new: true, short: 'Fixed payout on cancer diagnosis.',
    features: ['Early and major stage cover', 'Level or increasing sum assured', 'Premium waiver after diagnosis'],
    elig: 'Entry age 18 to 65 years.',
    prem: 'See brochure for premium options.', ben: '25% of sum assured on specified early-stage diagnosis and 100% on specified major-stage diagnosis, regardless of treatment cost. Monthly income of 1% of sum assured for 10 years to the nominee on death after a major-stage claim, subject to terms.' },
  { name: 'New Tech Term', no: '954', cat: 'Protection', short: 'Online pure term cover for large sums.',
    features: ['Pure term protection', 'High cover at low premium'],
    elig: 'Entry age 18 to 65 years. Policy term 10 to 40 years. Minimum sum assured ₹50 lakh.',
    prem: 'Regular or limited premium, see brochure.', ben: 'Sum assured payable on death during the term. No maturity benefit in a pure term plan.' },
  { name: 'Bima Platinum', no: '770', cat: 'Savings', new: true, short: 'Limited-premium savings plan with yearly income.',
    features: ['Non-linked, non-participating', 'Income of 10% of Basic Sum Assured each year in the payout period', 'Life cover'],
    elig: 'Entry age 30 days to 55 years (varies with premium paying term). Maturity age 28 to 75 years. Minimum Basic Sum Assured ₹3,00,000, in multiples of ₹10,000.',
    prem: 'Limited premium: 7, 10, 12, 15 or 18 years.', ben: 'Guaranteed income benefits and life cover as per the policy schedule. Payout period is the policy term minus the premium paying term.' },
  { name: 'New Endowment Plan', no: '714', cat: 'Savings', short: 'Savings with life cover and bonuses.',
    features: ['Participating (with-profits)', 'Death and maturity benefit', 'Loan facility, see brochure'],
    elig: 'Entry age 8 to 50 years. Policy term 12 to 35 years. Maturity age 20 to 75 years. Minimum sum assured ₹2,00,000.',
    prem: 'Regular premium for the policy term, see brochure for other modes.', ben: 'Sum assured plus bonuses on maturity or death. Bonuses are not guaranteed.' },
  { name: 'Jeevan Umang', no: '745', cat: 'Savings', short: 'Whole life cover with yearly survival income.',
    features: ['Life cover up to age 100', 'Survival benefit after premium term'],
    elig: 'Entry age 90 days to 55 years. Minimum sum assured ₹2,00,000.',
    prem: 'Premium paying term of 15, 20, 25 or 30 years.', ben: 'Regular survival income after the premium term and death benefit; bonuses are not guaranteed.' },
  { name: 'Jeevan Utsav', no: '871', cat: 'Savings', short: 'Guaranteed income with life cover.',
    features: ['Non-linked whole life income plan', 'Flexible income options'],
    elig: 'Minimum sum assured ₹5,00,000. Ask for the entry age and term for your case.',
    prem: 'Limited premium, see brochure.', ben: 'Guaranteed income and death benefit as per the chosen option.' },
  { name: 'Jeevan Labh', no: '936', cat: 'Savings', short: 'Limited-premium endowment with bonuses.',
    features: ['Participating', 'Shorter premium paying term'],
    elig: 'Entry age 8 to 59 years. Policy term 16, 21 or 25 years. Minimum sum assured ₹2,00,000.',
    prem: 'Limited premium, see brochure.', ben: 'Maturity and death benefit with bonuses, which are not guaranteed.' },
  { name: 'Amritbaal', no: '874', cat: 'Child', short: 'Savings plan for a child\'s future.',
    features: ['Guaranteed additions', 'Non-linked, non-participating'],
    elig: 'For children. Ask for entry age, term and premium for your child.',
    prem: 'See brochure.', ben: 'Lump sum or planned benefits for education and milestones, per the policy schedule.' },
  { name: 'New Jeevan Dhara-II', no: '892', cat: 'Retirement', new: true, short: 'Deferred annuity for lifelong income.',
    features: ['Guaranteed annuity rates from inception', 'Single or joint life', 'Top-up annuity option', 'Higher rates for larger premiums'],
    elig: 'Entry age 18 years up to 65 or 70 years depending on option. Minimum vesting age 30 years. Deferment 1 to 15 years by option.',
    prem: 'Single or regular premium.', ben: 'Lifelong annuity after the deferment period, with death benefit options as per the chosen annuity option.' },
  { name: 'Smart Pension', no: '879', cat: 'Pension', short: 'Pension plan to build a retirement income.',
    features: ['Annuity-based pension'], elig: 'Please ask me for eligibility and options.',
    prem: 'See brochure.', ben: 'Pension income as per the chosen option. Verify details in the LIC brochure.' },
  { name: 'SIIP', no: '852', cat: 'Investment-linked', short: 'Market-linked plan with systematic investing.',
    features: ['Unit-linked', 'Fund choice'], elig: 'Please ask me for eligibility and options.',
    prem: 'See brochure.', ben: 'Returns depend on market performance and are not guaranteed. The investment risk is borne by the policyholder.' },
]
