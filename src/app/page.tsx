import Link from 'next/link';
import { Button } from '@/components/ui/Button/Button';
import styles from './page.module.css';
import clsx from 'clsx';

export default function Home() {
  return (
    <section className={styles.heroSection}>
      <div className={clsx("container", styles.hero)}>
        <div className={styles.content}>
          <h1 className={styles.title}>Campers of your dreams</h1>
          <p className={styles.subtitle}>
            You can find everything you want in our catalog
          </p>
          <Link href="/catalog">
            <Button>View Now</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}