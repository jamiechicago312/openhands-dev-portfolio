"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Github, GitCommit, Star, GitFork, TrendingUp, Code, Activity } from "lucide-react"
import { personalInfo } from "@/data/personal"
import { formatRelativeTime } from "@/lib/utils"

interface GitHubStatsProps {
  stats: {
    totalRepos: number
    totalStars: number
    totalForks: number
    totalCommits: number
    languages: Record<string, number>
  }
}

function GitHubStats({ stats }: GitHubStatsProps) {

  const statItems = [
    { label: "Public Repos", value: stats.totalRepos, icon: Github },
    { label: "Total Stars", value: stats.totalStars, icon: Star },
    { label: "Total Forks", value: stats.totalForks, icon: GitFork },
    { label: "Commits", value: stats.totalCommits, icon: GitCommit },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statItems.map((item, index) => {
        const Icon = item.icon
        return (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {item.label}
              </span>
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">
              {item.value.toLocaleString()}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

interface RecentCommitsProps {
  commits: Array<{
    sha: string
    message: string
    date: string
    repo: string
    url: string
  }>
}

function RecentCommits({ commits }: RecentCommitsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
          <GitCommit className="h-5 w-5 text-green-600 dark:text-green-400" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          Recent Commits
        </h3>
      </div>

      <div className="space-y-4">
        {commits.map((commit, index) => (
          <motion.div
            key={commit.sha}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
          >
            <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2" />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900 dark:text-white font-medium truncate">
                {commit.message}
              </p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                  {commit.repo}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {formatRelativeTime(commit.date)}
                </span>
              </div>
            </div>
            <a
              href={commit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Code className="h-4 w-4" />
            </a>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <a
          href={`https://github.com/${personalInfo.github}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
        >
          <Github className="h-4 w-4" />
          <span className="text-sm font-medium">View All Activity</span>
        </a>
      </div>
    </motion.div>
  )
}

interface LanguageStatsProps {
  languages: Record<string, number>
}

function LanguageStats({ languages }: LanguageStatsProps) {
  const topLanguages = Object.entries(languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 8)

  const total = Object.values(languages).reduce((sum, count) => sum + count, 0)

  const languageColors: Record<string, string> = {
    JavaScript: "bg-yellow-500",
    TypeScript: "bg-blue-500",
    Python: "bg-green-500",
    React: "bg-cyan-500",
    "Next.js": "bg-gray-900",
    Vue: "bg-emerald-500",
    Go: "bg-blue-400",
    Rust: "bg-orange-600",
    Java: "bg-red-500",
    CSS: "bg-blue-600",
    HTML: "bg-orange-500",
    PHP: "bg-purple-500",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700"
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
          <TrendingUp className="h-5 w-5 text-purple-600 dark:text-purple-400" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          Most Used Languages
        </h3>
      </div>

      <div className="space-y-4">
        {topLanguages.map(([language, count], index) => {
          const percentage = Math.round((count / total) * 100)
          const colorClass = languageColors[language] || "bg-gray-500"

          return (
            <motion.div
              key={language}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${colorClass}`} />
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {language}
                  </span>
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {percentage}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className={`h-2 rounded-full ${colorClass}`}
                />
              </div>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

export function GitHubActivity() {
  // Mock data - in a real app, this would come from the GitHub API
  const mockStats = {
    totalRepos: 42,
    totalStars: 156,
    totalForks: 23,
    totalCommits: 1247,
    languages: {
      JavaScript: 25,
      TypeScript: 20,
      Python: 15,
      React: 12,
      "Next.js": 8,
      Vue: 6,
      Go: 4,
      CSS: 10,
    },
  }

  const mockCommits = [
    {
      sha: "abc123",
      message: "feat: add dark mode toggle component",
      date: "2024-01-15T10:30:00Z",
      repo: "portfolio-website",
      url: "https://github.com/username/portfolio-website/commit/abc123",
    },
    {
      sha: "def456",
      message: "fix: resolve mobile responsive issues",
      date: "2024-01-14T15:45:00Z",
      repo: "ecommerce-app",
      url: "https://github.com/username/ecommerce-app/commit/def456",
    },
    {
      sha: "ghi789",
      message: "docs: update README with installation guide",
      date: "2024-01-13T09:20:00Z",
      repo: "task-manager",
      url: "https://github.com/username/task-manager/commit/ghi789",
    },
    {
      sha: "jkl012",
      message: "refactor: optimize database queries",
      date: "2024-01-12T14:15:00Z",
      repo: "api-server",
      url: "https://github.com/username/api-server/commit/jkl012",
    },
    {
      sha: "mno345",
      message: "feat: implement user authentication",
      date: "2024-01-11T11:30:00Z",
      repo: "social-app",
      url: "https://github.com/username/social-app/commit/mno345",
    },
  ]

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-3 bg-gray-900 dark:bg-white rounded-lg">
              <Github className="h-8 w-8 text-white dark:text-gray-900" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
              GitHub Activity
            </h2>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A glimpse into my coding activity and contributions on GitHub.
          </p>
        </motion.div>

        {/* GitHub Stats */}
        <GitHubStats stats={mockStats} />

        {/* Recent Activity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <RecentCommits commits={mockCommits} />
          <LanguageStats languages={mockStats.languages} />
        </div>

        {/* GitHub Profile Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href={`https://github.com/${personalInfo.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium rounded-lg hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors duration-200 shadow-lg"
          >
            <Github className="h-6 w-6" />
            <span>Follow me on GitHub</span>
            <Activity className="h-5 w-5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}