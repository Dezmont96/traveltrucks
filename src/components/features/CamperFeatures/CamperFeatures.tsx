import React from 'react';
import { Camper } from '@/types';
import { CategoryBadge } from '@/components/ui/CategoryBadge/CategoryBadge';
import styles from './CamperFeatures.module.css';

interface CamperFeaturesProps {
  camper: Camper;
}

export const CamperFeatures: React.FC<CamperFeaturesProps> = ({ camper }) => {
  
  const formatForm = (form: string) => {
    return form
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase());
  };

  return (
    <div className={styles.container}>
      <div className={styles.badges}>
        <CategoryBadge 
          iconId="icon-automatic" 
          title={camper.transmission === 'automatic' ? 'Automatic' : 'Manual'} 
        />
        <CategoryBadge 
          iconId="icon-petrol" 
          title={camper.engine.charAt(0).toUpperCase() + camper.engine.slice(1)} 
        />

        {camper.AC && <CategoryBadge iconId="icon-ac" title="AC" />}
        {camper.bathroom && <CategoryBadge iconId="icon-bathroom" title="Bathroom" />}
        {camper.kitchen && <CategoryBadge iconId="icon-kitchen" title="Kitchen" />}
        {camper.TV && <CategoryBadge iconId="icon-tv" title="TV" />}
        {camper.radio && <CategoryBadge iconId="icon-radio" title="Radio" />}
        {camper.refrigerator && <CategoryBadge iconId="icon-refrigerator" title="Refrigerator" />}
        {camper.microwave && <CategoryBadge iconId="icon-lucide_microwave" title="Microwave" />}
        {camper.gas && <CategoryBadge iconId="icon-gas" title="Gas" />}
        {camper.water && <CategoryBadge iconId="icon-water" title="Water" />}
      </div>

      <div className={styles.detailsSection}>
        <h3 className={styles.title}>Vehicle details</h3>
        
        <ul className={styles.detailsList}>
          <li className={styles.item}>
            <span className={styles.label}>Form</span>
            <span className={styles.value}>{formatForm(camper.form)}</span>
          </li>
          <li className={styles.item}>
            <span className={styles.label}>Length</span>
            <span className={styles.value}>{camper.length}</span>
          </li>
          <li className={styles.item}>
            <span className={styles.label}>Width</span>
            <span className={styles.value}>{camper.width}</span>
          </li>
          <li className={styles.item}>
            <span className={styles.label}>Height</span>
            <span className={styles.value}>{camper.height}</span>
          </li>
          <li className={styles.item}>
            <span className={styles.label}>Tank</span>
            <span className={styles.value}>{camper.tank}</span>
          </li>
          <li className={styles.item}>
            <span className={styles.label}>Consumption</span>
            <span className={styles.value}>{camper.consumption}</span>
          </li>
        </ul>
      </div>
    </div>
  );
};