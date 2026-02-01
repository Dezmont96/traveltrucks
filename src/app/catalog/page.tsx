"use client";

import React, { useEffect } from 'react';
import { FilterSidebar } from '@/components/features/FilterSidebar/FilterSidebar';
import { CamperList } from '@/components/features/CamperList/CamperList';
import { useCamperStore } from '@/store/useCamperStore';
import { fetchCampers } from '@/lib/api';
import { Loader } from '@/components/ui/Loader/Loader';
import styles from './page.module.css';

export default function CatalogPage() {
  const { setCampers, setLoading, setError, isLoading } = useCamperStore();

  useEffect(() => {
    const loadInitialData = async () => {
      setLoading(true);
      try {
        const data = await fetchCampers({ page: 1, limit: 4 });
        setCampers(data, false);
      } catch {
        setError('Failed to load campers');
      } finally {
        setLoading(false);
      }
    };

    loadInitialData();
  }, [setCampers, setLoading, setError]);

  return (
    <div className={`container ${styles.catalogPage}`}>
      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <FilterSidebar />
        </aside>

        <main className={styles.content}>
          {isLoading && !useCamperStore.getState().campers.length ? (
            <Loader />
          ) : (
            <CamperList />
          )}
        </main>
      </div>
    </div>
  );
}