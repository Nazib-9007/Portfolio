const gh = 'https://github.com/Nazib-9007';
const icon = (n) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${n}/${n}-original.svg`;

export const profile = {
  name: 'Nazib',
  title: 'Aspiring Software & AI/ML Engineer',
  email: 'nazib.ice.bup@gmail.com',
  github: gh,
  photo: gh + '.png?size=600'
};

export const skills = {
  'Programming languages': [
    ['C', icon('c')], ['C++', icon('cplusplus')], ['Java', icon('java')],
    ['JavaScript', icon('javascript')], ['TypeScript', icon('typescript')],
    ['Python', icon('python')]
  ],
  'Frontend': [
    ['HTML5', icon('html5')], ['CSS3', icon('css3')],
    ['React.js', icon('react')], ['Tailwind CSS', icon('tailwindcss')]
  ],
  'Backend and data': [
    ['Node.js', icon('nodejs')], ['MySQL', icon('mysql')],
    ['NumPy', icon('numpy')], ['Pandas', icon('pandas')]
  ],
  'Tools': [
    ['Vercel', icon('vercel')], ['Selenium', icon('selenium')], ['Adobe']
  ],
  'Interests': [
    ['Full-stack web'], ['Software engineering'],
    ['Artificial intelligence'], ['Machine learning']
  ]
};

export const projects = [
  {
    name: 'Movie Explorer', type: 'React', repo: 'movie-explorer',
    text: 'Browse and search TV shows from the TVMaze API, with details in a modal.',
    tech: ['React', 'React Router', 'Tailwind CSS'],
    live: 'https://movie-explorer-sable-two.vercel.app'
  },
  {
    name: 'React.js Practice', type: 'React', repo: 'React_Js',
    text: 'Worked examples of components, props and core hooks.',
    tech: ['React', 'JavaScript', 'CSS3']
  },
  {
    name: 'Eco Warrior Campus', type: 'Web', repo: 'Eco_Warrior_Campus_CarbonEmission',
    text: 'A campus carbon emission project with an Express and MongoDB backend.',
    tech: ['JavaScript', 'Express', 'MongoDB']
  },
  {
    name: 'Static Portfolio Website', type: 'Web', repo: 'MY_Portfolio',
    text: 'A personal portfolio page built without a framework.',
    tech: ['HTML', 'CSS', 'JavaScript']
  },
  {
    name: 'BMI Calculator', type: 'Web', repo: 'BMI_Calculator',
    text: 'A browser tool for calculating body mass index.',
    tech: ['HTML', 'CSS', 'JavaScript']
  },
  {
    name: 'Color Palette Changer', type: 'Web', repo: 'Color_change_palate',
    text: 'A small exercise in changing page colors with DOM events.',
    tech: ['HTML', 'CSS', 'JavaScript']
  },
  {
    name: 'Python Practice', type: 'Python', repo: 'Python',
    text: 'Scripts written while learning Python fundamentals.',
    tech: ['Python']
  },
  {
    name: 'NumPy Notebooks', type: 'Jupyter Notebook', repo: 'Python/tree/HEAD/Numpy',
    text: 'Notebooks exploring NumPy and array structure.',
    tech: ['Jupyter Notebook', 'NumPy']
  }
].map((p) => ({ ...p, url: `${gh}/${p.repo}` }));