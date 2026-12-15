/**
 * Studio Content Data — Vignesh Murugan's screens in the monitor tower.
 *
 * Device shapes: 'tv' (wide CRT), 'monitor' (thin desktop), 'phone' (vertical).
 * TVs show work experience, monitors show publications and npm modules, phones show profiles.
 */
import { LINKS } from '../../../../config/portfolio';

export const PLATFORM_CONFIG = {
    experience: { color: '#0EA5E9', accentColor: '#0369a1', icon: '💼', label: 'Experience', shape: 'tv' },
    publication: { color: '#16A34A', accentColor: '#15803d', icon: '✍️', label: 'Publication', shape: 'monitor' },
    npm: { color: '#DC2626', accentColor: '#b91c1c', icon: '📦', label: 'NPM Module', shape: 'monitor' },
    profile: { color: '#F59E0B', accentColor: '#b45309', icon: '🔗', label: 'Profile', shape: 'phone' },
};

const S = (name) => `/textures/studio/${name}.webp`;
const tv = (n) => ({ frontTexture: S(`tvfront_${n}`), paintedFrontTexture: S(`tvfront_${n}_painted`) });
const mon = (n) => ({ frontTexture: S(`monitorfront_${n}`), paintedFrontTexture: S(`monitorfront_${n}_painted`) });
const ph = (n) => ({ frontTexture: S(`phonefront_${n}`), paintedFrontTexture: S(`phonefront_${n}_painted`) });

const RAW_CONTENT_DATA = [
    // ============ Experience (TVs) ============
    { id: 'ex-lilly', platform: 'experience', title: 'Senior Principal Engineer — Eli Lilly', date: 'Apr 2025 – Present · Bengaluru', sortDate: '2025-04-01', ...tv('lilly'),
      description: 'Enabling teams to unlock the full potential of AI/ML by architecting future-ready solutions that help take medical advancements to the masses.',
      url: '' },
    { id: 'ex-pluralsight', platform: 'experience', title: 'Software Engineer P4 — Pluralsight India', date: 'Jun 2023 – Mar 2025 · Bengaluru', sortDate: '2023-06-01', ...tv('pluralsight'),
      description: 'Led a team of developers responsible for content creation and ingestion tools, including video transcription into multiple languages and dialects. Spearheaded microservices architecture discussions, and contributed to tools for managing Guides content, improving content management efficiency by 60%.',
      url: '' },
    { id: 'ex-twilio', platform: 'experience', title: 'Software Engineer (L3) — Twilio', date: 'Feb 2022 – Jun 2023 · Bengaluru', sortDate: '2022-02-01', ...tv('twilio'),
      description: 'Developed and maintained services for the Real-Time Insights team, processing Kafka streams to generate actionable statistics. Delivered a cost-benefit analysis and resource optimization solution, improving process efficiency by 10%. Scalable backend systems with Java and AWS.',
      url: '' },
    { id: 'ex-amex', platform: 'experience', title: 'Engineer II — American Express', date: 'Oct 2019 – Feb 2022 · Bengaluru', sortDate: '2019-10-01', ...tv('amex'),
      description: 'As a full-stack developer, built and maintained Card Shop pages for card purchase and referral journeys. Improved page performance and usability, resulting in 80% increased user engagement.',
      url: '' },
    { id: 'ex-enquero', platform: 'experience', title: 'Senior Engineer — Enquero', date: 'Nov 2018 – Oct 2019 · Bengaluru', sortDate: '2018-11-01', ...tv('enquero'),
      description: 'Contributed to a multi-currency journey project for an Australian product company’s commerce site, enabling global transactions and driving an increase in global sales.',
      url: '' },
    { id: 'ex-medlife', platform: 'experience', title: 'Senior Software Engineer — Medlife', date: 'May 2018 – Nov 2018 · Bengaluru', sortDate: '2018-05-01', ...tv('medlife'),
      description: 'Developed a tool to extract prescription details and generate a doctor database, reducing manual data entry efforts by 30%.',
      url: '' },
    { id: 'ex-wipro', platform: 'experience', title: 'Technologist — Wipro Digital', date: 'Nov 2015 – May 2018 · Bengaluru', sortDate: '2015-11-01', ...tv('wipro'),
      description: 'Worked on digital transformation initiatives for business continuity and revenue generation. Delivered data visualization dashboards using D3.js, improving decision-making efficiency by 50%.',
      url: '' },
    { id: 'ex-odessa', platform: 'experience', title: 'Senior Software Engineer — Odessa Technologies', date: 'Jun 2013 – Nov 2015 · Bengaluru', sortDate: '2013-06-01', ...tv('odessa'),
      description: 'Enhanced leasing product features, enabling clients to generate additional revenue. Optimized database queries, reducing processing time by 80%.',
      url: '' },

    // ============ Publications & NPM modules (monitors) ============
    { id: 'pub-0', platform: 'publication', title: 'Using Custom Type Guards for Union Types', date: '', ...mon('pub0'),
      description: 'TypeScript — Blog on leveraging Type Guards for Union Types.', url: '' },
    { id: 'pub-1', platform: 'publication', title: 'Converting Array to Numbers Array', date: '', ...mon('pub1'),
      description: 'Blog on converting JavaScript string arrays to number arrays.', url: '' },
    { id: 'npm-0', platform: 'npm', title: 'Hamming Distance Calculator', date: '', ...mon('npm0'),
      description: 'Published npm module for calculating Hamming distance.', url: '' },
    { id: 'npm-1', platform: 'npm', title: 'Multi-Filter-Array', date: '', ...mon('npm1'),
      description: 'Published npm module for array filtering.', url: '' },
    { id: 'npm-2', platform: 'npm', title: 'URL-Comparer', date: '', ...mon('npm2'),
      description: 'Published npm module for URL comparison.', url: '' },

    // ============ Profiles (phones) ============
    { id: 'pf-linkedin', platform: 'profile', title: 'LinkedIn', description: 'Connect with me on LinkedIn.', date: '', ...ph('linkedin'), url: LINKS.linkedin },
    { id: 'pf-github', platform: 'profile', title: 'GitHub', description: 'My code on GitHub.', date: '', ...ph('github'), url: LINKS.github },
    { id: 'pf-medium', platform: 'profile', title: 'Medium', description: 'My writing on Medium.', date: '', ...ph('medium'), url: LINKS.medium },
];

export const CONTENT_DATA = RAW_CONTENT_DATA;

export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.sortDate || 0) - new Date(a.sortDate || 0))[0];
};
