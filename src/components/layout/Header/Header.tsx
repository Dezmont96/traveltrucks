"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import styles from './Header.module.css';

export const Header = () => {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={clsx("container", styles.headerContent)}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoTravel}>Travel</span>
          <span className={styles.logoTrucks}>Trucks</span>
        </Link>
        
        <nav className={styles.nav}>
          <Link 
            href="/" 
            className={clsx(styles.link, pathname === '/' && styles.active)}
          >
            Home
          </Link>
          <Link 
            href="/catalog" 
            className={clsx(styles.link, pathname === '/catalog' && styles.active)}
          >
            Catalog
          </Link>
        </nav>
      </div>
    </header>
  );
};