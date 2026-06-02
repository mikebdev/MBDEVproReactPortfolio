import { siteConfig } from '../config/site'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <p>Designed &amp; built by <strong>{siteConfig.name}</strong> · {year}</p>
    </footer>
  )
}
