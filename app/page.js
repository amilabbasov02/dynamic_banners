'use client';

import React from 'react';
import Link from 'next/link';
import Banner from './components/Banner';
import { useBanner } from './context/BannerContext';

export default function HomePage() {
  const { banners } = useBanner();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dynamic Banners</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '20px' }}>
        {banners.map((bannerData) => (
          <div key={bannerData.id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '5px' }}>
            <Banner {...bannerData} />
            <Link href={`/edit/${bannerData.id}`} style={{ display: 'block', marginTop: '10px', textAlign: 'center' }}>
              Edit Banner
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}