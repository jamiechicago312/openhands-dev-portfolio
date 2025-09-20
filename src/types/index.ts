export interface GitHubRepo {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  created_at: string
  updated_at: string
  pushed_at: string
  topics: string[]
  visibility: 'public' | 'private'
  archived: boolean
  fork: boolean
}

export interface GitHubUser {
  login: string
  id: number
  avatar_url: string
  html_url: string
  name: string | null
  company: string | null
  blog: string | null
  location: string | null
  email: string | null
  bio: string | null
  public_repos: number
  followers: number
  following: number
  created_at: string
}

export interface GitHubCommit {
  sha: string
  commit: {
    message: string
    author: {
      name: string
      email: string
      date: string
    }
  }
  html_url: string
  repository: {
    name: string
    full_name: string
    html_url: string
  }
}

export interface Skill {
  name: string
  level: number
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'tools' | 'languages'
  icon?: string
}

export interface Experience {
  id: string
  title: string
  company: string
  location: string
  startDate: string
  endDate?: string
  description: string[]
  technologies: string[]
  current?: boolean
}

export interface Education {
  id: string
  degree: string
  institution: string
  location: string
  startDate: string
  endDate?: string
  gpa?: string
  description?: string
  current?: boolean
}

export interface Project {
  id: string
  title: string
  description: string
  longDescription?: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  imageUrl?: string
  featured: boolean
  category: string
  status: 'completed' | 'in-progress' | 'planned'
}

export interface PersonalInfo {
  name: string
  title: string
  bio: string
  location: string
  email: string
  phone?: string
  website?: string
  github: string
  linkedin?: string
  twitter?: string
  resume?: string
  avatar?: string
}