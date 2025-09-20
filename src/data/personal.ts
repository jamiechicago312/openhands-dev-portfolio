import { PersonalInfo, Skill, Experience, Education, Project } from '@/types'

export const personalInfo: PersonalInfo = {
  name: "Your Name",
  title: "Full Stack Developer",
  bio: "Passionate full-stack developer with expertise in modern web technologies. I love building scalable applications and contributing to open-source projects.",
  location: "San Francisco, CA",
  email: "your.email@example.com",
  phone: "+1 (555) 123-4567",
  website: "https://yourwebsite.com",
  github: "yourusername", // Replace with actual GitHub username
  linkedin: "https://linkedin.com/in/yourprofile",
  twitter: "https://twitter.com/yourhandle",
  resume: "/resume.pdf",
  avatar: "/avatar.jpg"
}

export const skills: Skill[] = [
  // Frontend
  { name: "React", level: 95, category: "frontend" },
  { name: "Next.js", level: 90, category: "frontend" },
  { name: "TypeScript", level: 88, category: "frontend" },
  { name: "Tailwind CSS", level: 92, category: "frontend" },
  { name: "Vue.js", level: 75, category: "frontend" },
  
  // Backend
  { name: "Node.js", level: 85, category: "backend" },
  { name: "Python", level: 80, category: "backend" },
  { name: "Express.js", level: 82, category: "backend" },
  { name: "FastAPI", level: 75, category: "backend" },
  { name: "GraphQL", level: 70, category: "backend" },
  
  // Database
  { name: "PostgreSQL", level: 85, category: "database" },
  { name: "MongoDB", level: 80, category: "database" },
  { name: "Redis", level: 70, category: "database" },
  { name: "Prisma", level: 85, category: "database" },
  
  // DevOps & Tools
  { name: "Docker", level: 80, category: "devops" },
  { name: "AWS", level: 75, category: "devops" },
  { name: "Vercel", level: 90, category: "devops" },
  { name: "Git", level: 95, category: "tools" },
  { name: "VS Code", level: 95, category: "tools" },
  
  // Languages
  { name: "JavaScript", level: 95, category: "languages" },
  { name: "Python", level: 80, category: "languages" },
  { name: "Go", level: 60, category: "languages" },
]

export const experiences: Experience[] = [
  {
    id: "1",
    title: "Senior Full Stack Developer",
    company: "Tech Company Inc.",
    location: "San Francisco, CA",
    startDate: "2022-01",
    description: [
      "Led development of a high-traffic web application serving 100K+ daily users",
      "Architected and implemented microservices using Node.js and Docker",
      "Mentored junior developers and conducted code reviews",
      "Improved application performance by 40% through optimization techniques"
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "Docker", "AWS"],
    current: true
  },
  {
    id: "2",
    title: "Full Stack Developer",
    company: "Startup XYZ",
    location: "Remote",
    startDate: "2020-06",
    endDate: "2021-12",
    description: [
      "Built and maintained multiple client-facing web applications",
      "Implemented CI/CD pipelines reducing deployment time by 60%",
      "Collaborated with design team to create responsive user interfaces",
      "Integrated third-party APIs and payment processing systems"
    ],
    technologies: ["Vue.js", "Express.js", "MongoDB", "Stripe API", "Heroku"]
  },
  {
    id: "3",
    title: "Frontend Developer",
    company: "Digital Agency",
    location: "New York, NY",
    startDate: "2019-01",
    endDate: "2020-05",
    description: [
      "Developed responsive websites for various clients using modern frameworks",
      "Optimized website performance achieving 95+ Lighthouse scores",
      "Collaborated with UX/UI designers to implement pixel-perfect designs",
      "Maintained and updated legacy codebases"
    ],
    technologies: ["React", "SCSS", "WordPress", "jQuery", "Webpack"]
  }
]

export const education: Education[] = [
  {
    id: "1",
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Technology",
    location: "San Francisco, CA",
    startDate: "2015-09",
    endDate: "2019-05",
    gpa: "3.8/4.0",
    description: "Focused on software engineering, algorithms, and data structures. Active member of the Computer Science Club."
  },
  {
    id: "2",
    degree: "Full Stack Web Development Bootcamp",
    institution: "Coding Academy",
    location: "Online",
    startDate: "2018-06",
    endDate: "2018-12",
    description: "Intensive 6-month program covering modern web development technologies and best practices."
  }
]

export const featuredProjects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment processing and admin dashboard",
    longDescription: "A comprehensive e-commerce platform built with Next.js and Node.js, featuring user authentication, product management, shopping cart, payment processing with Stripe, and an admin dashboard for order management.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Tailwind CSS"],
    githubUrl: "https://github.com/yourusername/ecommerce-platform",
    liveUrl: "https://ecommerce-demo.vercel.app",
    featured: true,
    category: "Web Application",
    status: "completed"
  },
  {
    id: "2",
    title: "Task Management App",
    description: "Collaborative task management application with real-time updates",
    longDescription: "A modern task management application with real-time collaboration features, drag-and-drop functionality, team management, and progress tracking. Built with React and Socket.io for real-time updates.",
    technologies: ["React", "Socket.io", "Express.js", "MongoDB", "Material-UI"],
    githubUrl: "https://github.com/yourusername/task-manager",
    liveUrl: "https://taskmanager-demo.netlify.app",
    featured: true,
    category: "Productivity",
    status: "completed"
  },
  {
    id: "3",
    title: "Weather Dashboard",
    description: "Beautiful weather dashboard with location-based forecasts",
    longDescription: "An elegant weather dashboard that provides detailed weather information, 7-day forecasts, and interactive maps. Features location-based weather data, beautiful animations, and responsive design.",
    technologies: ["Vue.js", "OpenWeather API", "Chart.js", "SCSS"],
    githubUrl: "https://github.com/yourusername/weather-dashboard",
    liveUrl: "https://weather-dashboard-demo.surge.sh",
    featured: true,
    category: "Utility",
    status: "completed"
  }
]