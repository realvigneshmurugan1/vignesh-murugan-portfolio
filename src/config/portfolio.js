/**
 * ============================================================
 *  PORTFOLIO CONTENT — edit this file to make the site yours.
 *  Name, links, projects, achievements, skills, door signs and
 *  About-room text all come from here.
 *  Images live in /public/textures — see PERSONALIZE.md.
 * ============================================================
 */

// ---------- You ----------
export const PROFILE = {
    firstName: 'VIGNESH',                 // big scribble name in the corridor (keep it short: 3–9 letters works best)
    displayName: 'VIGNESH MURUGAN',       // name shown in the About room intro
    fullName: 'Vignesh Murugan',
    role: 'Senior Principal Engineer',
    tagline: ['<', 'senior principal', 'engineer', '/>'], // 4 parts shown under your name in the corridor
    roleTag: '(senior principal engineer)', // small line under the name in the About room
    motto: ['"Building impactful', 'software systems"'],
    location: 'Bengaluru',
    summary:
        'Software Engineer with 10+ years of experience specializing in full-stack development, microservices architecture and cloud-native solutions. Proficient in React, Node.js, Java and AWS.',
};

// ---------- Links ----------
export const LINKS = {
    email: 'vignesh328@gmail.com',
    github: 'https://github.com/VigneshMurugan',
    linkedin: 'https://www.linkedin.com/in/iamvigneshmurugan/',
    medium: 'https://medium.com/@vignesh328',
};

// ---------- Corridor doors, map menu and page titles ----------
// The room ids (gallery / studio / about / contact) are fixed; only the text changes.
export const ROOM_NAMES = {
    gallery: { sign: 'PROJECTS', menu: 'Projects', subtitle: 'Explore my projects' },
    studio: { sign: 'EXPERIENCE', menu: 'Experience', subtitle: 'Experience, publications & npm modules' },
    about: { sign: 'ABOUT', menu: 'About' },
    contact: { sign: 'CONTACT', menu: 'Contact' },
};

// ---------- Projects room (cards on the clothesline) ----------
const g = (name) => `/textures/gallery/${name}.webp`;

export const PROJECTS = [
    {
        id: 'transcription',
        title: 'TRANSCRIPTION',
        front: g('transcriptionprzod'),           // pencil-sketch card image
        painted: g('transcriptionprzod_painted'), // coloured card image (shown on hover)
        url: '',                                  // optional link for the "OPEN PROJECT" button
        description:
            'Video Transcription Tool — Pluralsight India (Jun 2023 – Present). Designed and implemented a tool for video transcription into multiple languages, improving accessibility for global users. Collaborated with the team to ensure high accuracy and scalability.',
        techStack: [], // logos on the back of the card (up to 4)
    },
    {
        id: 'insights',
        title: 'RT INSIGHTS',
        front: g('insightsprzod'),
        painted: g('insightsprzod_painted'),
        url: '',
        description:
            'Real-Time Insights System — Twilio (Feb 2022 – Jun 2023). Built and optimized services to process Kafka streams, generating actionable insights for resource optimization. Improved system reliability and reduced processing latency by 45%.',
        techStack: [g('kafkalogo'), g('javalogo'), g('awslogo')],
    },
    {
        id: 'commerce',
        title: 'MULTI-CURRENCY',
        front: g('commerceprzod'),
        painted: g('commerceprzod_painted'),
        url: '',
        description:
            'Multi-Currency Commerce Platform — Enquero (Nov 2018 – Oct 2019). Led the development of a multi-currency feature for a commerce platform, enabling seamless global transactions. Enhanced user experience, driving 45% growth in international sales.',
        techStack: [],
    },
];

// Every logo used above must be listed here (file names in /public/textures/gallery, without .webp)
export const TECH_LOGOS = ['kafkalogo', 'javalogo', 'awslogo'];

// ---------- About room ----------
const a = (name) => `/textures/about/${name}.webp`;

export const ABOUT_SECTIONS = {
    intro: { title: PROFILE.firstName, subtitle: '< senior principal engineer />' },
    awards: { title: 'HIGHLIGHTS', subtitle: 'Impact • Publications • NPM modules', heading: 'HIGHLIGHTS' },
    journey: { title: 'JOURNEY', subtitle: 'M.Tech Software Systems @ BITS · Eli Lilly', heading: 'JOURNEY' },
    skills: { title: 'SKILLS', subtitle: 'React • Node.js • Java • AWS • TypeScript', heading: 'SKILLS' },
};

// Three floating award cards. cardLabel = big word on the card, items = what opens on click.
export const AWARDS = {
    impact: {
        id: 'award-impact',
        cardLabel: 'IMPACT',
        layout: 'certificate_grid',
        title: 'Impact',
        items: [
            { label: '80% increased user engagement', date: 'American Express · Card Shop pages', image: a('a4_impact0') },
            { label: '60% better content-management efficiency', date: 'Pluralsight India · Guides content tools', image: a('a4_impact1') },
            { label: '45% lower processing latency', date: 'Twilio · Real-Time Insights System', image: a('a4_impact2') },
            { label: '45% growth in international sales', date: 'Enquero · Multi-Currency Commerce Platform', image: a('a4_impact3') },
            { label: '50% better decision-making efficiency', date: 'Wipro Digital · D3.js dashboards', image: a('a4_impact4') },
            { label: '80% less database processing time', date: 'Odessa Technologies · Query optimization', image: a('a4_impact5') },
            { label: '30% less manual data entry', date: 'Medlife · Prescription extraction tool', image: a('a4_impact6') },
            { label: '10% better process efficiency', date: 'Twilio · Cost-benefit & resource optimization', image: a('a4_impact7') },
        ].map((i) => ({ ...i, url: '' })),
        platformConfig: { label: 'IMPACT', color: '#1a1a1a', icon: '📈' },
    },
    writing: {
        id: 'award-writing',
        cardLabel: 'BLOGS',
        layout: 'certificate_grid',
        title: 'Publications',
        items: [
            { label: 'Using Custom Type Guards for Union Types', date: 'TypeScript blog', image: a('a4_pub0'), url: '' },
            { label: 'Converting Array to Numbers Array', date: 'JavaScript blog', image: a('a4_pub1'), url: '' },
        ],
        platformConfig: { label: 'PUBLICATION', color: '#1a1a1a', icon: '✍️' },
    },
    npm: {
        id: 'award-npm',
        cardLabel: 'NPM',
        layout: 'certificate_grid',
        title: 'NPM Modules',
        items: [
            { label: 'Hamming Distance Calculator', date: 'Calculates Hamming distance', image: a('a4_npm0'), url: '' },
            { label: 'Multi-Filter-Array', date: 'Array filtering', image: a('a4_npm1'), url: '' },
            { label: 'URL-Comparer', date: 'URL comparison', image: a('a4_npm2'), url: '' },
        ],
        platformConfig: { label: 'NPM MODULE', color: '#1a1a1a', icon: '📦' },
    },
};

// Two floating islands. The big 3D letters are part of the island images (uowyspa / freelancewyspa).
export const JOURNEY = {
    subtitle: 'M.Tech Software Systems @ BITS · Eli Lilly',
    leftIsland: { texture: a('uowyspa'), plaque: '2018' },
    rightIsland: { texture: a('freelancewyspa'), plaque: '2025-NOW' },
};

export const SKILLS_SUBTITLE = 'React • Node.js • Java • AWS • TypeScript';

// Skill balloons (size must be 'large', 'medium' or 'small' to match the balloon image shape)
export const SKILL_BALLOONS = [
    // Large
    { texture: a('reactduzybalon'), paintedTexture: a('reactduzybalon_painted'), label: 'React', size: 'large', x: -2.5, y: 2, z: 0.3, phase: 0 },
    { texture: a('nodeduzybalon'), paintedTexture: a('nodeduzybalon_painted'), label: 'Node.js', size: 'large', x: 2.5, y: 2.5, z: 0.2, phase: 1.5 },
    { texture: a('awsduzybalon'), paintedTexture: a('awsduzybalon_painted'), label: 'AWS', size: 'large', x: 0, y: 3, z: 0.5, phase: 3 },
    // Medium
    { texture: a('JSSREDNIBALON'), paintedTexture: a('JSSREDNIBALON_painted'), label: 'JavaScript', size: 'medium', x: -4, y: 1, z: -0.3, phase: 0.8 },
    { texture: a('typescriptsrednibalon'), paintedTexture: a('typescriptsrednibalon_painted'), label: 'TypeScript', size: 'medium', x: 4, y: 1.5, z: -0.2, phase: 2.2 },
    { texture: a('javasrednibalon'), paintedTexture: a('javasrednibalon_painted'), label: 'Java', size: 'medium', x: 0, y: 0.5, z: -0.4, phase: 4 },
    // Small
    { texture: a('vuemalybalon'), paintedTexture: a('vuemalybalon_painted'), label: 'Vue.js', size: 'small', x: -5.5, y: 2.5, z: -0.8, phase: 1.2 },
    { texture: a('redismalybalon'), paintedTexture: a('redismalybalon_painted'), label: 'Redis', size: 'small', x: 5.5, y: 3, z: -0.7, phase: 2.8 },
    { texture: a('postgresmalybalon'), paintedTexture: a('postgresmalybalon_painted'), label: 'PostgreSQL', size: 'small', x: -3, y: 4.5, z: -0.5, phase: 3.5 },
    { texture: a('sqlmalybalon'), paintedTexture: a('sqlmalybalon_painted'), label: 'SQL', size: 'small', x: 3.5, y: 4, z: -0.6, phase: 4.5 },
];

// ---------- Contact room barrels (up to 4; empty URLs are hidden) ----------
export const CONTACT_BARRELS = [
    { label: 'LINKEDIN', url: LINKS.linkedin },
    { label: 'GITHUB', url: LINKS.github },
    { label: 'MEDIUM', url: LINKS.medium },
].filter((b) => b.url);
