"use client";

import React, { useState, useEffect } from 'react';
import { useCamperStore } from '@/store/useCamperStore';
import { CamperCard } from '../CamperCard/CamperCard';
import { Button } from '@/components/ui/Button/Button';
import { fetchCampers } from '@/lib/api';
import { Loader } from '@/components/ui/Loader/Loader';
import styles from './CamperList.module.css';

export const CamperList = () => {
  const { campers, setCampers, isLoading, setLoading, currentFilters } = useCamperStore();
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setPage(1);
    setHasMore(true);
  }, [currentFilters]);

  const handleLoadMore = async () => {
    const nextPage = page + 1;
    setLoading(true);
    
    try {
      const params = { ...currentFilters, page: nextPage, limit: 4 };
      const data = await fetchCampers(params);
      
      if (data.length < 4) {
        setHasMore(false);
      }
      
      setCampers(data, true);
      setPage(nextPage);
    } catch {
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  if (isLoading && campers.length === 0) return <Loader />;

  return (
    <div className={styles.container}>
      {campers.length === 0 && !isLoading ? (
        <div className={styles.centered}>No campers found. Try changing filters.</div>
      ) : (
        <div className={styles.list}>
          {campers.map((camper) => (
            <CamperCard key={camper.id} camper={camper} />
          ))}
        </div>
      )}

      {isLoading && campers.length > 0 && <Loader />}

      {hasMore && campers.length > 0 && !isLoading && (
        <div className={styles.loadMoreWrapper}>
          <Button variant="outline" onClick={handleLoadMore}>
            Load More
          </Button>
        </div>
      )}
    </div>
  );
};