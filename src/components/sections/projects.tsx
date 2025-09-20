"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ExternalLink, Github, Star, GitFork, Calendar } from "lucide-react"
import { featuredProjects } from "@/data/personal"
import { Project, GitHubRepo } from "@/types"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
  project: Project
  index: number
}

function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
    >
      {/* Project Image Placeholder */}
      <div className="h-48 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center justify-between">
            <span className={cn(
              "px-3 py-1 rounded-full text-xs font-medium",
              project.status === "completed" 
                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                : project.status === "in-progress"
                ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
            )}>
              {project.status.replace('-', ' ')}
            </span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium text-white border border-white/30">
              {project.category}
            </span>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Project Title */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          {project.title}
        </h3>

        {/* Project Description */}
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-md font-medium"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-md font-medium">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>

        {/* Project Links */}
        <div className="flex items-center space-x-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Github className="h-4 w-4" />
              <span className="text-sm">Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              <span className="text-sm">Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

interface GitHubProjectCardProps {
  repo: GitHubRepo
  index: number
}

function GitHubProjectCard({ repo, index }: GitHubProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
    >
      {/* Repository Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
            {repo.name}
          </h3>
          {repo.description && (
            <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
              {repo.description}
            </p>
          )}
        </div>
        {repo.fork && (
          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-md font-medium ml-2">
            Fork
          </span>
        )}
      </div>

      {/* Repository Stats */}
      <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
        {repo.language && (
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-blue-500 rounded-full" />
            <span>{repo.language}</span>
          </div>
        )}
        <div className="flex items-center space-x-1">
          <Star className="h-4 w-4" />
          <span>{repo.stargazers_count}</span>
        </div>
        <div className="flex items-center space-x-1">
          <GitFork className="h-4 w-4" />
          <span>{repo.forks_count}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Calendar className="h-4 w-4" />
          <span>{new Date(repo.updated_at).toLocaleDateString()}</span>
        </div>
      </div>

      {/* Topics */}
      {repo.topics && repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-4">
          {repo.topics.slice(0, 3).map((topic) => (
            <span
              key={topic}
              className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-md"
            >
              {topic}
            </span>
          ))}
          {repo.topics.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-md">
              +{repo.topics.length - 3}
            </span>
          )}
        </div>
      )}

      {/* Repository Link */}
      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
      >
        <Github className="h-4 w-4" />
        <span className="text-sm font-medium">View Repository</span>
      </a>
    </motion.div>
  )
}

export function Projects() {
  const [activeTab, setActiveTab] = React.useState<'featured' | 'github'>('featured')
  const [githubRepos, setGithubRepos] = React.useState<GitHubRepo[]>([])
  const [loading, setLoading] = React.useState(false)

  const loadGitHubRepos = async () => {
    setLoading(true)
    try {
      // This would be replaced with actual API call
      // For now, we'll use mock data
      const mockRepos: GitHubRepo[] = [
        {
          id: 1,
          name: "awesome-project",
          full_name: "username/awesome-project",
          description: "An awesome project built with React and Node.js",
          html_url: "https://github.com/username/awesome-project",
          homepage: null,
          language: "TypeScript",
          stargazers_count: 42,
          forks_count: 8,
          created_at: "2023-01-15T10:00:00Z",
          updated_at: "2024-01-15T10:00:00Z",
          pushed_at: "2024-01-15T10:00:00Z",
          topics: ["react", "nodejs", "typescript"],
          visibility: "public",
          archived: false,
          fork: false,
        },
        // Add more mock repos as needed
      ]
      setGithubRepos(mockRepos)
    } catch (error) {
      console.error('Error loading GitHub repos:', error)
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    if (activeTab === 'github' && githubRepos.length === 0) {
      loadGitHubRepos()
    }
  }, [activeTab, githubRepos.length])

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            My Projects
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A collection of projects I&apos;ve worked on, showcasing my skills and passion for development.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-1 flex">
            <button
              onClick={() => setActiveTab('featured')}
              className={cn(
                "px-6 py-2 rounded-md font-medium transition-all duration-200",
                activeTab === 'featured'
                  ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
              )}
            >
              Featured Projects
            </button>
            <button
              onClick={() => setActiveTab('github')}
              className={cn(
                "px-6 py-2 rounded-md font-medium transition-all duration-200 flex items-center space-x-2",
                activeTab === 'github'
                  ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
              )}
            >
              <Github className="h-4 w-4" />
              <span>GitHub Repos</span>
            </button>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeTab === 'featured' ? (
            featuredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))
          ) : loading ? (
            // Loading skeleton
            Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 animate-pulse"
              >
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-4" />
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded mb-2" />
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3 mb-4" />
                <div className="flex space-x-2">
                  <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16" />
                  <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-20" />
                </div>
              </div>
            ))
          ) : (
            githubRepos.map((repo, index) => (
              <GitHubProjectCard key={repo.id} repo={repo} index={index} />
            ))
          )}
        </div>

        {/* View More Button */}
        {activeTab === 'github' && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <a
              href={`https://github.com/yourusername`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors duration-200"
            >
              <Github className="h-5 w-5" />
              <span>View All Repositories</span>
            </a>
          </motion.div>
        )}
      </div>
    </section>
  )
}