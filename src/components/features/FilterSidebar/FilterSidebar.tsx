"use client";

import React, { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button/Button';
import { FilterCard } from '@/components/ui/FilterCard/FilterCard';
import { useCamperStore } from '@/store/useCamperStore';
import { fetchCampers } from '@/lib/api';
import { FetchCampersParams } from '@/types';
import styles from './FilterSidebar.module.css';

export const FilterSidebar = () => {
  const { setCampers, setLoading, setError, setFilters } = useCamperStore();

  const [location, setLocation] = useState('');
  const [form, setForm] = useState<FetchCampersParams['form']>('');
  const [equipment, setEquipment] = useState<string[]>([]);

  const handleEquipmentToggle = (value: string) => {
    setEquipment((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const handleSearch = async () => {
    setLoading(true);
    setError(null);

    const params: FetchCampersParams = {
      page: 1,
      limit: 4,
      location: location || undefined,
      form: form || undefined,
      AC: equipment.includes('AC') || undefined,
      kitchen: equipment.includes('kitchen') || undefined,
      TV: equipment.includes('TV') || undefined,
      bathroom: equipment.includes('bathroom') || undefined,
      transmission: equipment.includes('transmission') ? 'automatic' : undefined,
    };

    setFilters(params);

    try {
      const data = await fetchCampers(params);
      setCampers(data, false);
    } catch {
      setError('Nothing found with these filters.');
      setCampers([], false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <aside className={styles.sidebar}>
      <div>
        <label className={styles.label}>Location</label>
        <div className={styles.inputWrapper}>
          <input
            type="text"
            className={styles.input}
            placeholder="City"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <Icon id="icon-Map" width={20} height={20} className={styles.inputIcon} />
        </div>
      </div>

      <div className={styles.section}>
        <p className={styles.filtersTitle}>Filters</p>
        <h3 className={styles.sectionTitle}>Vehicle equipment</h3>
        <div className={styles.grid}>
          <FilterCard iconId="icon-ac" label="AC" isActive={equipment.includes('AC')} onClick={() => handleEquipmentToggle('AC')} />
          <FilterCard iconId="icon-automatic" label="Automatic" isActive={equipment.includes('transmission')} onClick={() => handleEquipmentToggle('transmission')} />
          <FilterCard iconId="icon-kitchen" label="Kitchen" isActive={equipment.includes('kitchen')} onClick={() => handleEquipmentToggle('kitchen')} />
          <FilterCard iconId="icon-tv" label="TV" isActive={equipment.includes('TV')} onClick={() => handleEquipmentToggle('TV')} />
          <FilterCard iconId="icon-bathroom" label="Bathroom" isActive={equipment.includes('bathroom')} onClick={() => handleEquipmentToggle('bathroom')} />
        </div>

        <h3 className={styles.sectionTitle} style={{ marginTop: '32px' }}>Vehicle type</h3>
        <div className={styles.grid}>
          <FilterCard iconId="icon-van" label="Van" isActive={form === 'panelTruck'} onClick={() => setForm(form === 'panelTruck' ? '' : 'panelTruck')} />
          <FilterCard iconId="icon-fully-integrated" label="Fully Integrated" isActive={form === 'fullyIntegrated'} onClick={() => setForm(form === 'fullyIntegrated' ? '' : 'fullyIntegrated')} />
          <FilterCard iconId="icon-alcove" label="Alcove" isActive={form === 'alcove'} onClick={() => setForm(form === 'alcove' ? '' : 'alcove')} />
        </div>
      </div>

      <Button className={styles.searchBtn} onClick={handleSearch}>Search</Button>
    </aside>
  );
};