import { siteConfig } from '../config/site'
import { SectionHeading } from './About'
import styles from './Skills.module.css'

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.inner}>
        <SectionHeading label="Skills" />
        <div className={styles.pills}>
          {siteConfig.skills.map(skill => (
            <span key={skill} className={styles.pill}>{skill}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
