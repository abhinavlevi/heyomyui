import { Button } from '@heyomyui/ui';
import { GitFork, Github, Star, Users } from 'lucide-react';
import Link from 'next/link';
import type { GitHubCommunityData } from '@/lib/github';

export function GitHubCommunity({ data }: { data: GitHubCommunityData }) {
  if (data.status === 'unconfigured') {
    return (
      <div className="hy-community-card">
        <div style={{ maxWidth: '34rem' }}>
          <h3 style={{ margin: '0 0 0.25rem', fontSize: '1rem', fontWeight: 600 }}>
            Help build it
          </h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--hy-fg-muted)' }}>
            heyomyui is young, so early contributions shape it. Add a component, fix a bug or
            improve the docs.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Button asChild size="sm" variant="outline">
            <Link href="/docs/open-source">Read the contributing guide</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (data.status === 'error') {
    return (
      <div className="hy-community-card">
        <div style={{ maxWidth: '34rem' }}>
          <h3 style={{ margin: '0 0 0.25rem', fontSize: '1rem', fontWeight: 600 }}>
            {data.fullName}
          </h3>
          <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--hy-fg-muted)' }}>
            {data.reason === 'rate_limited'
              ? 'GitHub API rate limit reached. Live repository statistics will appear automatically once refreshed.'
              : 'Unable to retrieve live repository statistics from GitHub right now.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <Button asChild size="sm" variant="outline" leftIcon={<Github size={14} />}>
            <a href={data.repoUrl} target="_blank" rel="noreferrer">
              View on GitHub
            </a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="hy-community-card">
      <div>
        <div className="hy-community-stats">
          <div className="hy-stat">
            <span
              className="hy-stat__value"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Star size={15} aria-hidden="true" />
              {data.stars.toLocaleString()}
            </span>
            <span className="hy-stat__label">Stars</span>
          </div>
          <div className="hy-stat">
            <span
              className="hy-stat__value"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <GitFork size={15} aria-hidden="true" />
              {data.forks.toLocaleString()}
            </span>
            <span className="hy-stat__label">Forks</span>
          </div>
          <div className="hy-stat">
            <span
              className="hy-stat__value"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Users size={15} aria-hidden="true" />
              {data.totalContributors.toLocaleString()}
            </span>
            <span className="hy-stat__label">Contributors</span>
          </div>
        </div>

        {data.contributors.length > 0 ? (
          <div className="hy-contributors-list" aria-label="Repository contributors">
            {data.contributors.map((contributor) => (
              <a
                key={contributor.login}
                href={contributor.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="hy-contributor-chip"
              >
                <img src={contributor.avatarUrl} alt={`${contributor.login} avatar`} />
                <span>@{contributor.login}</span>
              </a>
            ))}
          </div>
        ) : (
          <p style={{ margin: '0.75rem 0 0', fontSize: '0.8125rem', color: 'var(--hy-fg-muted)' }}>
            New repository — be the first contributor on GitHub.
          </p>
        )}
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <Button asChild size="sm" variant="primary" leftIcon={<Star size={14} />}>
          <a href={data.repoUrl} target="_blank" rel="noreferrer">
            Star on GitHub
          </a>
        </Button>
        <Button asChild size="sm" variant="outline" leftIcon={<Github size={14} />}>
          <a href={`${data.repoUrl}/contribute`} target="_blank" rel="noreferrer">
            Contribute
          </a>
        </Button>
      </div>
    </div>
  );
}
