"use client";

import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { Button } from '@/components/ui/Button/Button';
import styles from './BookingForm.module.css';

export const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bookingDate: null as Date | null,
    comment: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
    setIsSubmitted(true);
    
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', bookingDate: null, comment: '' });
    }, 3000);
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Book your campervan now</h3>
      <p className={styles.subtitle}>Stay connected! We are always ready to help you.</p>
      
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          required
          type="text"
          placeholder="Name*"
          className={styles.input}
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
        <input
          required
          type="email"
          placeholder="Email*"
          className={styles.input}
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />

        <div className={styles.datePickerWrapper}>
          <DatePicker
            selected={formData.bookingDate}
            onChange={(date: Date | null) => setFormData({...formData, bookingDate: date})}
            placeholderText="Booking date*"
            className={styles.input}
            dateFormat="dd.MM.yyyy"
            minDate={new Date()}
            required
            calendarClassName={styles.customCalendar}
            popperPlacement="bottom-start"
          />
        </div>

        <textarea
          placeholder="Comment"
          className={styles.textarea}
          value={formData.comment}
          onChange={(e) => setFormData({...formData, comment: e.target.value})}
        />
        
        <Button type="submit" className={styles.submitBtn}>
          Send
        </Button>
      </form>

      {isSubmitted && (
        <div className={styles.successMessage}>
          Booking successful!
        </div>
      )}
    </div>
  );
};