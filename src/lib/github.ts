import { Octokit } from '@octokit/rest'
import { GitHubRepo, GitHubUser, GitHubCommit } from '@/types'

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN,
})

export async function getGitHubUser(username: string): Promise<GitHubUser | null> {
  try {
    const { data } = await octokit.rest.users.getByUsername({
      username,
    })
    return data as GitHubUser
  } catch (error) {
    console.error('Error fetching GitHub user:', error)
    return null
  }
}

export async function getGitHubRepos(username: string, limit = 50): Promise<GitHubRepo[]> {
  try {
    const { data } = await octokit.rest.repos.listForUser({
      username,
      type: 'all' as const,
      sort: 'updated',
      per_page: limit,
    })
    return data as GitHubRepo[]
  } catch (error) {
    console.error('Error fetching GitHub repos:', error)
    return []
  }
}

export async function getGitHubCommits(username: string, limit = 10): Promise<GitHubCommit[]> {
  try {
    const { data: events } = await octokit.rest.activity.listPublicEventsForUser({
      username,
      per_page: 100,
    })

    const pushEvents = events
      .filter(event => event.type === 'PushEvent')
      .slice(0, limit)

    const commits: GitHubCommit[] = []

    for (const event of pushEvents) {
      if (event.payload && 'commits' in event.payload && Array.isArray(event.payload.commits)) {
        const eventCommits = event.payload.commits.slice(0, 3) // Get first 3 commits from each push
        for (const commit of eventCommits) {
          commits.push({
            sha: commit.sha,
            commit: {
              message: commit.message,
              author: {
                name: commit.author.name,
                email: commit.author.email,
                date: event.created_at || new Date().toISOString(),
              },
            },
            html_url: `https://github.com/${event.repo?.name}/commit/${commit.sha}`,
            repository: {
              name: event.repo?.name?.split('/')[1] || '',
              full_name: event.repo?.name || '',
              html_url: `https://github.com/${event.repo?.name}`,
            },
          })
        }
      }
    }

    return commits.slice(0, limit)
  } catch (error) {
    console.error('Error fetching GitHub commits:', error)
    return []
  }
}

export async function getGitHubStats(username: string) {
  try {
    const user = await getGitHubUser(username)
    const repos = await getGitHubRepos(username, 100)

    if (!user) return null

    const languages = repos.reduce((acc, repo) => {
      if (repo.language) {
        acc[repo.language] = (acc[repo.language] || 0) + 1
      }
      return acc
    }, {} as Record<string, number>)

    const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0)
    const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0)

    return {
      user,
      totalRepos: user.public_repos,
      totalStars,
      totalForks,
      languages,
      topRepos: repos
        .filter(repo => !repo.fork)
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 6),
    }
  } catch (error) {
    console.error('Error fetching GitHub stats:', error)
    return null
  }
}