"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { fetchCamperById } from "@/lib/api";
import { Camper } from "@/types";
import { Icon } from "@/components/ui/Icon";
import { BookingForm } from "@/components/features/BookingForm/BookingForm";
import { CamperFeatures } from "@/components/features/CamperFeatures/CamperFeatures";
import { CamperReviews } from "@/components/features/CamperReviews/CamperReviews";
import { Loader } from "@/components/ui/Loader/Loader";
import styles from "./page.module.css";
import clsx from "clsx";

export default function CamperDetailsPage() {
  const { id } = useParams();
  const [camper, setCamper] = useState<Camper | null>(null);
  const [activeTab, setActiveTab] = useState<"features" | "reviews">("features");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const loadCamper = async () => {
      try {
        const data = await fetchCamperById(id as string);
        setCamper(data);
      } catch {
        console.error("Failed to load camper details");
      } finally {
        setIsLoading(false);
      }
    };

    loadCamper();
  }, [id]);

  if (isLoading) return <div className="container"><Loader /></div>;
  if (!camper) return <div className="container">Camper not found</div>;

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(camper.price);

  return (
    <div className={clsx("container", styles.page)}>
      <header className={styles.header}>
        <h1 className={styles.name}>{camper.name}</h1>
        <div className={styles.meta}>
          <div className={styles.rating}>
            <Icon id="icon-star" width={16} height={16} className={styles.starIcon} />
            <span>{camper.rating} ({camper.reviews.length} Reviews)</span>
          </div>
          <div className={styles.location}>
            <Icon id="icon-Map" width={16} height={16} className={styles.mapIcon} />
            <span>{camper.location}</span>
          </div>
        </div>
        <p className={styles.price}>{formattedPrice}</p>
      </header>

      <section className={styles.gallery}>
        {camper.gallery.map((img, index) => (
          <div key={index} className={styles.imageWrapper}>
            <Image
              src={img.original}
              alt={`${camper.name} ${index + 1}`}
              width={290}
              height={310}
              className={styles.image}
            />
          </div>
        ))}
      </section>

      <p className={styles.description}>{camper.description}</p>

      <div className={styles.tabsHeader}>
        <button
          className={clsx(styles.tab, activeTab === "features" && styles.activeTab)}
          onClick={() => setActiveTab("features")}
        >
          Features
        </button>
        <button
          className={clsx(styles.tab, activeTab === "reviews" && styles.activeTab)}
          onClick={() => setActiveTab("reviews")}
        >
          Reviews
        </button>
      </div>

      <div className={styles.contentLayout}>
        <div className={styles.leftColumn}>
          {activeTab === "features" && <CamperFeatures camper={camper} />}
          {activeTab === "reviews" && <CamperReviews reviews={camper.reviews} />}
        </div>

        <aside className={styles.rightColumn}>
          <BookingForm />
        </aside>
      </div>
    </div>
  );
}