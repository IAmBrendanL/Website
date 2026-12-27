import Link from "next/link"
import styles from "@/styles/PostNav.module.css"
import { PostLink } from "@/utils/posts"

type Props = {
  prev: PostLink | null
  next: PostLink | null
}

export default function PostNav({ prev, next }: Props) {
  if (!prev && !next) return null

  return (
    <nav className={styles.postNav} aria-label="More posts">
      {next && (
        <div className={styles.upNext}>
          <span className={styles.navLabel}>Up next</span>
          <Link href={`/posts/${next.slug}`} className={styles.navTitle}>
            {next.title}{" "}
            <span className={styles.arrow} aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </div>
      )}
      {prev && (
        <Link href={`/posts/${prev.slug}`} className={styles.prevLink}>
          &larr; Previously: {prev.title}
        </Link>
      )}
    </nav>
  )
}