/* Extra About section. Change these two links if your routes are different. */
const SCAMS_URL = '/benefits-scams/';
const CONTACT_URL = '/contact/';

const TEAM = [
  ['Benefits researchers', 'check eligibility rules, income limits and payment amounts against official federal and state sources.'],
  ['AI researchers', 'track policy updates, new income limits and program changes, then pass every finding to our team for verification.'],
  ['Writers', 'turn complex program rules into simple guides that anyone can follow.'],
  ['Editors and publishers', 'review each article for accuracy, clarity and fairness before it goes live.'],
  ['Developers', 'build and maintain our website and free tools so they stay fast, secure and easy to use on any device.'],
];

const PROCESS = [
  ['Official sources first', 'our information comes from agencies like the USDA, HHS, HUD, CMS and state human services departments. Each guide links to the sources behind it.'],
  ['Up-to-date figures', 'benefit amounts and income limits change every year. We update our guides when new figures are released and show the date each guide was last updated.'],
  ['Human review', 'AI tools support our research, but our team checks every fact, figure and claim before publishing.'],
  ['State-by-state accuracy', 'where rules differ by state, we say so clearly and point you to your state\u2019s official agency.'],
];

const icon = (d) => (
  <span className="fbi-info-ico" aria-hidden="true">
    <svg viewBox="0 0 24 24"><path d={d} /></svg>
  </span>
);

const TEAM_ICONS = [
  'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 5 5',
  'M4 12a8 8 0 0 1 14-5l2 2m0-5v5h-5m5 3a8 8 0 0 1-14 5l-2-2m0 5v-5h5',
  'M4 20l4-1L20 7l-3-3L5 16l-1 4Z',
  'M5 12l4 4L19 6',
  'M9 7l-5 5 5 5m6-10 5 5-5 5',
];

const PROCESS_ICONS = [
  'M3 10l9-6 9 6M5 10v8m5-8v8m4-8v8m5-8v8M3 20h18',
  'M5 5h14v15H5zM5 10h14M9 3v4m6-4v4',
  'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21c1-8 15-8 16 0',
  'M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12Zm0-14v4',
];

export default function AboutInfo() {
  return (
    <div className="fbi-info" id="fbi-info">
      <section className="fbi-band fbi-soft-band">
        <div className="fbi-wrap">
        <div className="fbi-info-top">
        <div className="fbi-info-intro fbi-reveal">
          <p className="fbi-info-lead">
            Free Benefits Insider helps individuals and families across the United States understand the government benefits available to them. We cover programs like SNAP (food stamps), Medicaid, TANF cash assistance and HUD housing.
          </p>
          <p>
            Every state runs these programs differently, and official websites can be confusing. We turn the rules into plain-English guides that explain who qualifies, how much you may receive, and how to apply. Our free Benefits Finder tool also helps you see which programs you may be eligible for, in just a few minutes.
          </p>
        </div>

        <div className="fbi-info-who fbi-reveal">
          {icon('M4 21V5l8-2v18m0-13 8 2v11M2 21h20M7 8h2m-2 4h2m-2 4h2m6-3h2m-2 4h2')}
          <h2>Who We Are</h2>
          <p>
            Free Benefits Insider is operated by AccounTech Studio LLC, a US-registered company. The website and its team are managed by AI Devora, AccounTech Studio&apos;s technology and digital publishing company.
          </p>
        </div>
        </div>

        </div>
      </section>

      <section className="fbi-band">
        <div className="fbi-wrap">
        <div className="fbi-info-split fbi-reveal">
          <div>
            <h2>Our Team</h2>
            <p>Our guides are created by a team of specialists, each with a clear role:</p>
            <p className="fbi-info-note">
              We keep our team members&apos; full names private for their privacy and safety. Every guide still goes through the same research, editing and fact-checking process before we publish it.
            </p>
          </div>
          <ul className="fbi-info-team">
            {TEAM.map(([role, text], i) => (
              <li key={role}>
                {icon(TEAM_ICONS[i])}
                <p><strong>{role}</strong> {text}</p>
              </li>
            ))}
          </ul>
        </div>

        </div>
      </section>

      <section className="fbi-band fbi-soft-band">
        <div className="fbi-wrap">
        <div className="fbi-reveal">
          <h2>How We Create Our Content</h2>
          <ul className="fbi-info-process">
            {PROCESS.map(([title, text], i) => (
              <li key={title}>
                {icon(PROCESS_ICONS[i])}
                <p><strong>{title}:</strong> {text}</p>
              </li>
            ))}
          </ul>
        </div>

        </div>
      </section>

      <section className="fbi-band">
        <div className="fbi-wrap">
        <div className="fbi-info-free fbi-reveal">
          <div>
            <h2>Independent and Free to Use</h2>
            <p>
              Free Benefits Insider is an independent information website. We are not a government agency, and we are not affiliated with USDA, HHS, HUD or any state benefits office. We cannot approve or process applications. You must apply through your state agency or the official program website.
            </p>
          </div>
          <p className="fbi-info-warn">
            Applying for government benefits is always free. We will never charge you a fee or ask for your Social Security number, bank details or passwords. If anyone asks you to pay to get or speed up benefits, it&apos;s a scam. <a href={SCAMS_URL}>Learn how to spot and avoid benefits scams.</a>
          </p>
        </div>

        <div className="fbi-info-contact fbi-reveal">
          <div>
            <h2>Contact Us</h2>
            <p>
              Found outdated information or an error in one of our guides? Have a question about a program? Contact us and our team will review it.
            </p>
          </div>
          <a className="fbi-btn" href={CONTACT_URL}>Contact Us</a>
        </div>
        </div>
      </section>
    </div>
  );
}
