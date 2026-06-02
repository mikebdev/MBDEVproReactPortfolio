import { useApi } from '../hooks/useApi'
import { apiService } from '../services/apiService'
import { SectionHeading } from './About'
import styles from './Projects.module.css'

export default function Projects() {
  const { data: projects, loading, error, refetch } = useApi(apiService.getProjects)

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeading label="Projects" />

        {loading && <ProjectsSkeleton />}

        {error && (
          <div className={styles.error}>
            <p>Failed to load projects: {error}</p>
            <button onClick={refetch} className={styles.retryBtn}>Retry</button>
          </div>
        )}

        {projects && (
          <div className={styles.grid}>
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function ProjectCard({ project }) {
  const tags = ['React', 'Node.js', 'API'].slice(0, (project.id % 3) + 1)

  return (
    <article className={styles.card}>
      <div className={styles.cardTop}>
        <FolderIcon />
        <div className={styles.cardLinks}>
          <a href="#" aria-label="GitHub repo">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>
          <a href="#" aria-label="Live demo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>
        </div>
      </div>
      <h3 className={styles.cardTitle}>{capitalize(project.title.split(' ').slice(0, 4).join(' '))}</h3>
      <p className={styles.cardBody}>{project.body.slice(0, 100)}…</p>
      <div className={styles.tags}>
        {tags.map(tag => <span key={tag} className={styles.tag}>{tag}</span>)}
      </div>
    </article>
  )
}

function ProjectsSkeleton() {
  return (
    <div className={styles.grid}>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className={`${styles.card} ${styles.skeleton}`} aria-hidden="true">
          <div className={styles.skeletonLine} style={{ width: '40%', height: '1.5rem' }} />
          <div className={styles.skeletonLine} style={{ width: '70%' }} />
          <div className={styles.skeletonLine} style={{ width: '100%' }} />
          <div className={styles.skeletonLine} style={{ width: '90%' }} />
        </div>
      ))}
    </div>
  )
}

function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="36" height="36" style={{ color: 'var(--accent)' }}>
      <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" />
    </svg>
  )
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
