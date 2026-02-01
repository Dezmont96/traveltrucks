// src/components/features/CamperReviews/CamperReviews.tsx
import React from 'react';
import { Review } from '@/types';
import { Icon } from '@/components/ui/Icon';
import styles from './CamperReviews.module.css';
import clsx from 'clsx';

interface CamperReviewsProps {
  reviews: Review[];
}

export const CamperReviews: React.FC<CamperReviewsProps> = ({ reviews }) => {
  if (!reviews || reviews.length === 0) {
    return <p>No reviews yet for this camper.</p>;
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        id="icon-star"
        width={16}
        height={16}
        className={clsx(styles.starIcon, index < rating && styles.starFilled)}
      />
    ));
  };

  return (
    <div className={styles.container}>
      {reviews.map((review, index) => (
        <div key={index} className={styles.reviewItem}>
          <div className={styles.header}>
            <div className={styles.avatar}>
              {review.reviewer_name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h4 className={styles.name}>{review.reviewer_name}</h4>
              <div className={styles.stars}>
                {renderStars(review.reviewer_rating)}
              </div>
            </div>
          </div>
          <p className={styles.comment}>{review.comment}</p>
        </div>
      ))}
    </div>
  );
};