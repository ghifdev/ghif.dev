// Copy for the repeating parts of the page. `n` is the footnote number, which
// is fixed by hand because some footnotes refer to others by number.

type Job = {
  n: number;
  name: string;
  role: string;
  when: string;
  /** Decimal years, for the timeline bar. Leave `to` out for the current job. */
  from: number;
  to?: number;
  kind: 'work' | 'study';
  summary: string;
  /** The result to pick out in coral, worded exactly as in the summary. */
  key?: string;
  note: string;
};

export const jobs: Job[] = [
  {
    n: 4,
    name: 'Singapore Airlines',
    role: 'AI and Data Professional',
    when: 'July 2023 to now',
    from: 2023.5,
    kind: 'work',
    summary:
      "I build the platform that runs AI across the company. I also led the in-house data platform that replaced three legacy systems and saved $2M a year, and I'm now moving it to Databricks.",
    key: 'saved $2M a year',
    note: 'I appear in one of their commercials.',
  },
  {
    n: 5,
    name: 'Shopee',
    role: 'Senior Data Engineer, Marketplace Intelligence',
    when: 'June 2022 to July 2023',
    from: 2022.42,
    to: 2023.5,
    kind: 'work',
    summary:
      'I turned terabytes of daily shopping traffic into metrics teams could use, and cut a two-day data pipeline to four hours.',
    key: 'cut a two-day data pipeline to four hours',
    note: 'This is where I first seriously considered learning Chinese #iykyk. See footnote 16.',
  },
  {
    n: 6,
    name: 'Deloitte',
    role: 'Consultant, Artificial Intelligence and Data',
    when: 'January 2021 to June 2022',
    from: 2021,
    to: 2022.42,
    kind: 'work',
    summary: 'I built data and AI systems for insurance, banking, retail and telecoms clients.',
    note: 'Consulting life is not for the faint of heart.',
  },
  {
    n: 7,
    name: 'National University of Singapore',
    role: 'Master of Computing, Computer Science',
    when: '2019 to 2021',
    from: 2019,
    to: 2021,
    kind: 'study',
    summary: 'I studied artificial intelligence alongside my job at Micron.',
    note: "A part-time master's is also not for the faint of heart. Then covid moved everything online, and I still don't know whether to be sad or happy.",
  },
  {
    n: 8,
    name: 'Micron',
    role: 'Software Engineer, then Data Scientist',
    when: 'August 2016 to January 2021',
    from: 2016.6,
    to: 2021,
    kind: 'work',
    summary:
      'I brought sensors and predictive models to semiconductor factories, including one that predicts pump failures and could save up to $1M a year.',
    key: 'could save up to $1M a year',
    note: "I composed their Quality Campaign jingle. Don't ask me for the lyrics.",
  },
  {
    n: 9,
    name: 'Nanyang Technological University',
    role: 'B.Eng. (Hons.), Electrical and Electronics',
    when: '2012 to 2016',
    from: 2012,
    to: 2016,
    kind: 'study',
    summary: 'I studied electrical and electronics engineering.',
    note: 'Majoring in music would have been more accurate. I did two concerts with NTU Jazz and Blues, and was music director for ICN Cultural Production, a musical about Indonesian folklore.',
  },
];

type Project = {
  n: number;
  name: string;
  link?: { text: string; url: string };
  what: string;
  note: string;
};

export const projects: Project[] = [
  {
    n: 10,
    name: 'Keepers.id',
    link: { text: 'Visit Keepers.id', url: 'https://keepers.id' },
    what: 'Turns a camera roll into a photo album in 10 minutes, delivered to your doorstep in a few days.',
    note: 'The album takes 10 minutes. Putting it off took you three years.',
  },
  {
    n: 11,
    name: 'games.ghif.dev',
    link: { text: 'Play the games', url: 'https://games.ghif.dev' },
    what: 'Small browser games, designed and built by me.',
    note: 'Tested thoroughly, during hours I will not disclose.',
  },
  {
    // Add a link once it opens.
    n: 12,
    name: 'Detective Vesper',
    what: 'An AI-generated series about a detective and the murder mysteries she solves. Opening soon.',
    note: 'The technical term is brain rot.',
  },
];
