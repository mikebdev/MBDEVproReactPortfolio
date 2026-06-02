import { siteConfig } from '../config/site'
import styles from './About.module.css'

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeading label="About Me" />
        <div className={styles.grid}>
          <div className={styles.avatar}>
            <div className={styles.avatarPlaceholder}>
              {/* {siteConfig.name.charAt(0)} */}
              <img src={siteConfig.portfolioImage} alt={`${siteConfig.name}'s avatar`} className={styles.avatarImage} />
            </div>
          </div>
          <div className={styles.text}>
            <p>
              {siteConfig.bio} 
            </p>
            <p>
              When I&apos;m not writing code, you can find me hiking, at the GYM, working on my houses, 
              playing games, spending time with family, or experimenting with side projects.
            </p>
            <a href={siteConfig.resumeUrl} className={styles.resumeLink} target="_blank" rel="noreferrer">
              Download Resume ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SectionHeading({ label }) {
  return (
    <div className={styles.heading}>
      <span className={styles.label}>{label}</span>
      <hr className={styles.rule} />
    </div>
  )
}
