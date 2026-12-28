export const RULES_MONTH = 'December 2026';
const NONEXP = 'Alabama,Florida,Georgia,Kansas,Mississippi,South Carolina,Tennessee,Texas,Wisconsin,Wyoming'.split(',');
const PER = { weekly: 4.33, biweekly: 2.17, semimonthly: 2, monthly: 1, annually: 1 / 12 };
const n = (v) => Math.max(0, Number(v) || 0);
const up = (v) => Math.ceil(v - 1e-6);
export const money = (v) => '$' + Math.round(v).toLocaleString('en-US');
const povertyMonthly = (state, size) => {
  const [base, add] = state === 'Alaska' ? [19950, 7100] : state === 'Hawaii' ? [18360, 6530] : [15960, 5680];
  return (base + add * (size - 1)) / 12;
};
const MAX = [306, 562, 808, 1023, 1217, 1463, 1616, 1841];
const LINK = {
  snap: 'https://www.fns.usda.gov/snap/state-directory', medicaid: 'https://www.medicaid.gov/', tanf: 'https://www.usa.gov/welfare-benefits',
  liheap: 'https://www.acf.hhs.gov/ocs/programs/liheap', sun: 'https://www.fns.usda.gov/summer/sunbucks', school: 'https://www.fns.usda.gov/cn',
  wic: 'https://www.fns.usda.gov/wic', lifeline: 'https://www.lifelinesupport.org/', housing: 'https://www.hud.gov/topics/housing_choice_voucher_program_section_8',
  ssi: 'https://www.ssa.gov/ssi', msp: 'https://www.medicare.gov/basics/costs/help/medicare-savings-programs', ui: 'https://www.dol.gov/general/topic/unemployment-insurance',
  headstart: 'https://www.headstart.gov/', pell: 'https://studentaid.gov/',
};
// Replace each path with the real article URL.
export const GUIDES = {
  snap: ['What Is SNAP EBT? Eligibility, Benefits & How to Use It', '/government-benefits/'],
  medicaid: ['What Is Medicaid? Eligibility, Coverage & How to Apply', '/government-benefits/'],
  housing: ['What Is HUD Housing? Programs, Eligibility & How to Apply', '/government-benefits/'],
  tanf: ['What Is TANF? Cash Benefits, Eligibility & How to Apply', '/government-benefits/'],
};

export function evaluate(d) {
  const size = n(d.size) || 1, u5 = n(d.under5), k = n(d.kids), preg = d.pregnant === 'yes';
  const old = d.sixty === 'yes', od = old || d.disability === 'yes';
  const earned = n(d.earned) * PER[d.frequency], inc = earned + n(d.unearned) * PER[d.frequency];
  const line = povertyMonthly(d.state, size), pct = (inc / line) * 100;
  const cur = new Set(d.current), has = (...x) => x.some((i) => cur.has(i));
  const via = (...x) => 'Because you get ' + x.filter((i) => cur.has(i)).map((i) => ({ snap: 'SNAP', tanf: 'TANF', ssi: 'SSI', medicaid: 'Medicaid', school: 'free school meals', housing: 'federal housing help', veterans: 'a Veterans Pension' })[i]).join(' and ') + '.';
  const you = `Your income of ${money(inc)} a month is about ${Math.round(pct)}% of the poverty line for ${size}.`;
  const out = [];
  const add = (id, cat, title, status, reason = you, notes = [], value = '') => {
    if (cur.has(id)) { status = 'already'; reason = 'You told us you already get this.'; value = ''; }
    if (d.earned === '' && d.unearned === '') notes = ['Add your income to get a more accurate result.', ...notes];
    out.push({ id, cat, title, status, reason, notes, value: status === 'not' ? '' : value, url: LINK[id] });
  };

  // SNAP (FY2027)
  const std = size <= 3 ? 217 : size === 4 ? 229 : size === 5 ? 268 : 308;
  const extra = Math.max(0, size - 8), i = Math.min(size, 8) - 1;
  const gross = up(line * 1.3), netLimit = up(line);
  const care = n(d.care), cs = n(d.childSupport), med = od ? Math.max(0, n(d.medical) - 35) : 0;
  const adj = Math.max(0, inc - 0.2 * earned - std - care - cs - med);
  const shelter = n(d.rent) + n(d.electric) + n(d.heating) + n(d.water) + n(d.phone);
  let ded = Math.max(0, shelter - adj / 2);
  if (!od) ded = Math.min(ded, 769);
  const net = Math.max(0, adj - ded);
  const lower48 = d.state !== 'Alaska' && d.state !== 'Hawaii';
  let ben = MAX[i] + 225 * extra - up(net * 0.3);
  if (size <= 2) ben = Math.max(25, ben);
  const grossOk = od || inc <= gross, netOk = net <= netLimit;
  let st = netOk && ben > 0 && grossOk ? 'likely' : netOk && ben > 0 && pct <= 200 ? 'possibly' : 'not';
  const notes = [];
  if (!lower48) {
    st = grossOk ? 'possibly' : 'not';
    notes.push(`${d.state} has its own SNAP deductions and benefit amounts, so no estimate is shown. Gross limit: ${money(gross)}.`);
  } else if (st === 'possibly') notes.push('Most states raise the gross limit to 200% of poverty.');
  if (u5 === 0) notes.push('Adults 18 to 64 with no children under 14 may need to work, train or volunteer 80 hours a month to keep SNAP beyond 3 months.');
  if (n(d.savings) > (od ? 4750 : 3000)) notes.push(`Your savings are over the ${money(od ? 4750 : 3000)} SNAP asset limit.`);
  add('snap', 'food', 'SNAP food benefits', st, st === 'not' ? you : st === 'possibly' && lower48 ? `${you} It is above the SNAP gross limit of ${money(gross)}.` : `Your income of ${money(inc)} passes the FY2027 ${lower48 ? 'limits' : 'gross limit'} for a household of ${size}.`, notes.slice(0, 3), lower48 ? `About ${money(ben)} a month` : '');
  const how = lower48 ? [
    `Adjusted income: ${money(inc)} − ${money(0.2 * earned)} (20% of earnings) − ${money(std)} standard − ${money(care)} care − ${money(cs)} child support − ${money(med)} medical = ${money(adj)}`,
    `Shelter costs (no internet): ${money(shelter)}`,
    `Shelter deduction: ${money(shelter)} − half of ${money(adj)}${od ? ' (no cap)' : ' (cap $769)'} = ${money(ded)}`,
    `Net income: ${money(adj)} − ${money(ded)} = ${money(net)} (limit ${money(netLimit)})`,
    `Benefit: ${money(MAX[i] + 225 * extra)} − 30% of ${money(net)}${size <= 2 ? ' (minimum $25)' : ''} = ${money(Math.max(0, ben))}`,
  ] : [];

  // Medicaid and CHIP
  const nonexp = NONEXP.includes(d.state), young = u5 + k > 0 || preg;
  let m = 'not';
  if (has('ssi') || (young && pct <= 200) || (!nonexp && pct <= 138) || (d.state === 'Wisconsin' && pct <= 100)) m = 'likely';
  else if ((young && pct <= 300) || (nonexp && (od || (u5 + k > 0 && pct <= 50)))) m = 'possibly';
  add('medicaid', 'health', 'Medicaid and CHIP', m, has('ssi') ? 'Most states give Medicaid with SSI.' : you,
    [!nonexp ? 'Starting in 2027, many adults must report work, school or volunteering unless exempt.' : `${d.state} has not expanded Medicaid for adults. Check HealthCare.gov for coverage options.`]);

  add('tanf', 'cash', 'TANF cash assistance', !young ? 'not' : pct <= 100 ? 'possibly' : 'not', pct <= 50 && young ? `${you} This is a strong possibility.` : you,
    ['Each state sets its own limit, usually far below the poverty line. Time limits and work rules apply.']);

  const energy = n(d.electric) + n(d.heating) > 0 || d.heatInRent, cat = has('snap', 'tanf', 'ssi');
  add('liheap', 'utility', 'LIHEAP energy help', !energy ? 'not' : cat || pct <= 150 ? 'likely' : pct <= 200 ? 'possibly' : 'not',
    !energy ? 'You did not list an energy bill or heat included in rent.' : cat ? via('snap', 'tanf', 'ssi') : you,
    ['Funds are limited. Apply early, and ask about crisis help if you have a shutoff notice.', ...(d.heatInRent ? ['Your heating is included in rent. Ask your LIHEAP office how this affects your help.'] : []), ...(pct > 150 && pct <= 200 ? ['Some states use 60% of state median income.'] : [])]);

  const sunCat = has('snap', 'tanf', 'medicaid', 'school');
  add('sun', 'food', 'SUN Bucks (Summer EBT)', k && (sunCat || pct <= 185) ? 'likely' : 'not',
    !k ? 'Needs a child age 5 to 18.' : sunCat ? `${via('snap', 'tanf', 'medicaid', 'school')} Often enrolled automatically.` : pct <= 185 ? `${you} Apply.` : you,
    ['Only in states that take part. Check USDA’s map.'], `${money(k * (d.state === 'Hawaii' ? 189 : 120))} for the summer`);

  const free = has('snap', 'tanf') || pct <= 130;
  add('school', 'family', 'School meals', k && (free || pct <= 185) ? 'likely' : 'not',
    !k ? 'Needs a child age 5 to 18.' : has('snap', 'tanf') ? `Free, usually automatic. ${via('snap', 'tanf')}` : `${free ? 'Free meals. ' : pct <= 185 ? 'Reduced price meals. ' : ''}${you}`,
    k && !free && pct > 185 ? ['Some states give free meals to all students.'] : []);

  const wicCat = has('snap', 'medicaid', 'tanf'), wicOk = u5 > 0 || preg;
  add('wic', 'family', 'WIC', wicOk && (wicCat || pct <= 185) ? 'likely' : 'not', !wicOk ? 'Needs a child under 5 or a pregnancy.' : wicCat ? via('snap', 'medicaid', 'tanf') : you);

  const lf = has('snap', 'medicaid', 'ssi', 'housing', 'veterans');
  add('lifeline', 'connect', 'Lifeline phone or internet discount', lf || pct <= 135 ? 'likely' : 'not', lf ? via('snap', 'medicaid', 'ssi', 'housing', 'veterans') : you,
    ['One per household. This is not a free laptop program.'], 'Up to $9.25 a month');

  const share = inc ? Math.round((n(d.rent) / inc) * 100) : 0;
  add('housing', 'housing', 'Section 8 and public housing', (n(d.rent) > 0 && n(d.rent) >= inc / 2) || pct <= 200 ? 'possibly' : 'not',
    inc && n(d.rent) ? `Rent is ${share}% of your income${share > 30 ? ', above what HUD considers affordable' : ''}.` : you,
    ['Limits use your area median income. Waitlists are often long. Call 211 for emergency rent help.']);

  add('ssi', 'senior', 'Supplemental Security Income (SSI)', od && pct <= 100 ? 'possibly' : 'not', you,
    n(d.savings) > 2000 ? ['SSI limits savings to $2,000 (single) or $3,000 (couple).'] : []);
  add('msp', 'health', 'Medicare Savings Programs', has('medicare') && pct <= 135 ? 'possibly' : 'not', has('medicare') ? you : 'For people who have Medicare.');
  add('ui', 'jobs', 'Unemployment benefits', d.status === 'unemployed' ? 'possibly' : 'not', d.status === 'unemployed' ? 'Worth checking with your state.' : 'For people who are unemployed.');
  if (cur.has('unemployment')) Object.assign(out[out.length - 1], { status: 'already', reason: 'You told us you already get this.' });
  add('headstart', 'family', 'Head Start', u5 && (pct <= 100 || has('tanf', 'ssi')) ? 'likely' : 'not', !u5 ? 'Needs a child under 5.' : has('tanf', 'ssi') ? via('tanf', 'ssi') : you);
  add('pell', 'education', 'FAFSA and Pell Grants', ['college', 'planning'].includes(d.student) ? 'possibly' : 'not', ['college', 'planning'].includes(d.student) ? 'Worth checking. This page applies no income cut-off.' : 'For students or people planning college.');
  for (const [id, title] of [['chip', 'CHIP'], ['medicare', 'Medicare'], ['ssdi', 'SSDI'], ['retirement', 'Social Security retirement'], ['veterans', 'Veterans Pension']])
    if (cur.has(id)) add(id, 'other', title, 'already');
  return { programs: out, inc, pct, size, how };
}
