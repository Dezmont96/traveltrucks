"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import clsx from 'clsx';
import { Camper } from '@/types';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button/Button';
import { CategoryBadge } from '@/components/ui/CategoryBadge/CategoryBadge';
import { useCamperStore } from '@/store/useCamperStore';
import styles from './CamperCard.module.css';

interface CamperCardProps {
  camper: Camper;
}

export const CamperCard: React.FC<CamperCardProps> = ({ camper }) => {
  const { favorites, toggleFavorite } = useCamperStore();
  
  const isFavorite = favorites.includes(camper.id);

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    currencyDisplay: 'symbol',
  })
    .format(camper.price)
    .replace('€', '€');

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={camper.gallery[0]?.thumb || '/placeholder.jpg'}
          alt={camper.name}
          fill
          sizes="292px"
          className={styles.image}
          priority={false}
        />
      </div>

      <div className={styles.info}>
        <div className={styles.header}>
          <h2 className={styles.name}>{camper.name}</h2>
          <div className={styles.priceWrapper}>
            <span className={styles.price}>{formattedPrice}</span>
            <button
              type="button"
              className={styles.heartBtn}
              onClick={() => toggleFavorite(camper.id)}
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              <Icon
                id="icon-heart"
                width={24}
                height={24}
                className={clsx(styles.heartIcon, isFavorite && styles.heartActive)}
              />
            </button>
          </div>
        </div>

        <div className={styles.meta}>
          <div className={styles.ratingWrapper}>
            <Icon id="icon-star" width={16} height={16} className={styles.starIcon} />
            <span className={styles.ratingText}>
              {camper.rating} ({camper.reviews.length} Reviews)
            </span>
          </div>
          <div className={styles.locationWrapper}>
            <Icon id="icon-Map" width={16} height={16} className={styles.mapIcon} />
            <span className={styles.locationText}>{camper.location}</span>
          </div>
        </div>

        <p className={styles.description}>{camper.description}</p>

        <div className={styles.categories}>
          <CategoryBadge 
            iconId="icon-automatic" 
            title={camper.transmission === 'automatic' ? 'Automatic' : 'Manual'} 
          />
          
          <CategoryBadge 
            iconId="icon-petrol" 
            title={camper.engine.charAt(0).toUpperCase() + camper.engine.slice(1)} 
          />

          {camper.kitchen && <CategoryBadge iconId="icon-kitchen" title="Kitchen" />}
          {camper.AC && <CategoryBadge iconId="icon-ac" title="AC" />}
          {camper.TV && <CategoryBadge iconId="icon-tv" title="TV" />}
          {camper.bathroom && <CategoryBadge iconId="icon-bathroom" title="Bathroom" />}
        </div>

        <Link href={`/catalog/${camper.id}`}>
          <Button>Show more</Button>
        </Link>
      </div>
    </article>
  );
};