'use client';

import React, { createContext, useContext, useState } from 'react';
import { banners as initialBanners } from '../data/banners';

const BannerContext = createContext();

export const BannerProvider = ({ children }) => {
  const [banners, setBanners] = useState(initialBanners);

  const updateBanner = (id, updatedData) => {
    setBanners((prevBanners) =>
      prevBanners.map((banner) =>
        banner.id === id ? { ...banner, ...updatedData } : banner
      )
    );
  };

  const getBannerById = (id) => {
    return banners.find((banner) => banner.id === id);
  };

  return (
    <BannerContext.Provider value={{ banners, updateBanner, getBannerById }}>
      {children}
    </BannerContext.Provider>
  );
};

export const useBanner = () => {
  return useContext(BannerContext);
};