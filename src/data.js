export const GITHUB_USER = 'Lkhamaa552';
// All my data in one place. Pages read from here instead of hardcoding it in JSX.

export const profile = {
  name: 'Aranjmaa Lkhamaa',
  role: 'Computer Engineering Student · Aspiring Web Developer',
  photo: 'https://lkhamaa552.github.io/portfolio/photo.jpg',
  location: 'Bayankhongor, Mongolia',
  email: 'nyamdavaaaranjmaa@gmail.com',
  github: 'https://github.com/Lkhamaa552',
  startedCoding: 2026,
  bio: [
    'I am a Computer Engineering student at Gachon University, where I started in 2026. I come from Bayankhongor, Mongolia.',
    'I am learning to build web applications with HTML, CSS, JavaScript and React. I like turning an idea into a working page step by step, and my goal is to use technology to solve practical, everyday problems for people and small communities.',
    'Outside of study, I practise yoga, keep a journal, and dream of travelling to Italy.'
  ]
};

export const education = [
  {
    degree: 'B.S. in Computer Engineering',
    school: 'Gachon University, South Korea',
    years: '2026 – present',
        notes: ['Courses include Web Programming and Operating Systems.', 'Team project: LIFEOS, a personal deadline tracker.', 'Built my first Node.js HTTP server (node-lab).']  }
];

export const skills = ['HTML & CSS', 'JavaScript', 'React', 'React Router', 'Node.js', 'npm', 'Git & GitHub', 'Web Accessibility', 'Teamwork'];
export const languages = [
  { name: 'Mongolian', level: 'Native', percent: 100 },
  { name: 'English', level: 'IELTS 6.5', percent: 72 },
  { name: 'Korean', level: 'Studied up to Level 3', percent: 45 },
  { name: 'French', level: 'Beginner', percent: 18 }
];

export const projects = [
  {
    id: 1,
    title: 'LIFEOS',
    summary: 'A personal deadline tracker built with my team.',
    details: 'LIFEOS keeps return windows, warranties, food expiry dates, subscription renewals and errands in one place and counts down to each one. It has sign-in, an overview with color-coded countdowns, and dark and light themes.',
    role: 'Team project with two classmates. I deployed my own copy on GitHub Pages.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://lkhamaa552.github.io/lifeos/',
    repo: 'https://github.com/Lkhamaa552/lifeos'
  },
  {
    id: 2,
    title: 'Weather Dashboard',
    summary: 'Live weather by city name or latitude and longitude.',
    details: 'Uses the free Open-Meteo API. useEffect fetches new data whenever the coordinates change, with loading, error messages, input validation and an AbortController to cancel old requests.',
    role: 'Individual homework (Week 12).',
    tech: ['React', 'API'],
    live: 'https://lkhamaa552.github.io/weather-dashboard/',
    repo: 'https://github.com/Lkhamaa552/weather-dashboard'
  },
  {
    id: 3,
    title: 'Mini Shop',
    summary: 'A shopping cart that updates the total instantly.',
    details: 'Products can be added, removed and changed in quantity. The cart is an array in React state and the total is calculated from it with reduce.',
    role: 'Individual homework (Week 12).',
    tech: ['React', 'JavaScript'],
    live: 'https://lkhamaa552.github.io/shopping-cart/',
    repo: 'https://github.com/Lkhamaa552/shopping-cart'
  },
  {
    id: 4,
    title: 'Student Directory',
    summary: 'One reusable profile card component used three times.',
    details: 'A Vite + React app where a StudentProfileCard component receives five props: name, student ID, major, year and GPA.',
    role: 'Individual task (Week 11).',
    tech: ['React'],
    live: 'https://lkhamaa552.github.io/task11/',
    repo: 'https://github.com/Lkhamaa552/task11'
  },
  {
    id: 5,
    title: 'Book Search App',
    summary: 'Search books with the Open Library API.',
    details: 'Type a title or author and the app shows matching books as cards with covers, using fetch and async/await.',
    role: 'Individual homework (Week 7).',
    tech: ['HTML', 'CSS', 'JavaScript', 'API'],
    live: 'https://lkhamaa552.github.io/webpro-book-search/',
    repo: 'https://github.com/Lkhamaa552/webpro-book-search'
  },
  {
    id: 6,
    title: 'Web Programming Course Site',
    summary: 'All my weekly assignments in one place.',
    details: 'A course portfolio with every week of the class, task previews, and my own lavender design.',
    role: 'Individual, built and updated during the whole semester.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    live: 'https://lkhamaa552.github.io/Web-programming/',
    repo: 'https://github.com/Lkhamaa552/Web-programming'
  }
];