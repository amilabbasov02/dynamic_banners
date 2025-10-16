'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useBanner } from '../context/BannerContext';
import Banner from './Banner'; // Import the Banner component for preview

const EditBannerForm = ({ bannerId }) => {
  const router = useRouter();
  const { getBannerById, updateBanner } = useBanner();
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    const banner = getBannerById(bannerId);
    if (banner) {
      setFormData(banner);
    }
  }, [bannerId, getBannerById]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleProductChange = (index, e) => {
    const { name, value } = e.target;
    const newProducts = [...formData.products];
    newProducts[index] = { ...newProducts[index], [name]: value };
    setFormData((prev) => ({ ...prev, products: newProducts }));
  };

  const handleLogoChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      logo: { ...prev.logo, [name]: value },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateBanner(bannerId, formData);
    router.push('/');
  };

  const handleDownload = async () => {
    try {
      const response = await fetch('/api/download', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to download banner');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${formData.id || 'banner'}.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (error) {
      console.error('Download error:', error);
      alert('An error occurred while downloading the banner.');
    }
  };

  if (!formData) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div style={{ marginBottom: '30px', padding: '20px', border: '1px dashed #ccc', backgroundColor: '#f9f9f9' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Live Preview</h2>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {/* The Banner component is used here for the live preview */}
          <Banner {...formData} />
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <h2>Edit Banner: {formData.id}</h2>
        
        <details open>
          <summary>Colors</summary>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px', paddingTop: '10px' }}>
            <label>Background: <input type="color" name="backgroundColor" value={formData.backgroundColor} onChange={handleChange} /></label>
            <label>Border: <input type="color" name="borderColor" value={formData.borderColor} onChange={handleChange} /></label>
            <label>Brand: <input type="color" name="brandColor" value={formData.brandColor} onChange={handleChange} /></label>
            <label>Product Name: <input type="color" name="productNameColor" value={formData.productNameColor} onChange={handleChange} /></label>
            <label>Price: <input type="color" name="priceColor" value={formData.priceColor} onChange={handleChange} /></label>
            <label>Old Price: <input type="color" name="oldPriceColor" value={formData.oldPriceColor} onChange={handleChange} /></label>
          </div>
        </details>

        <details>
          <summary>Logo</summary>
          <fieldset style={{ border: '1px solid #ccc', padding: '10px', marginTop: '10px' }}>
            <label>Logo URL: <input type="text" name="src" value={formData.logo.src} onChange={handleLogoChange} style={{ width: '100%' }} /></label>
            <label>Click URL: <input type="text" name="url" value={formData.logo.url} onChange={handleLogoChange} style={{ width: '100%' }} /></label>
          </fieldset>
        </details>

        {formData.products.map((product, index) => (
          <details key={index}>
            <summary>Product {index + 1}</summary>
            <fieldset style={{ border: '1px solid #ccc', padding: '10px', marginTop: '10px' }}>
              <label>Name: <input type="text" name="name" value={product.name} onChange={(e) => handleProductChange(index, e)} style={{ width: '100%' }} /></label>
              <label>Brand: <input type="text" name="brand" value={product.brand} onChange={(e) => handleProductChange(index, e)} style={{ width: '100%' }} /></label>
              <label>Image URL: <input type="text" name="image" value={product.image} onChange={(e) => handleProductChange(index, e)} style={{ width: '100%' }} /></label>
              <label>Click URL: <input type="text" name="url" value={product.url} onChange={(e) => handleProductChange(index, e)} style={{ width: '100%' }} /></label>
              <label>Price: <input type="text" name="price" value={product.price} onChange={(e) => handleProductChange(index, e)} /></label>
              <label>Old Price: <input type="text" name="oldPrice" value={product.oldPrice || ''} onChange={(e) => handleProductChange(index, e)} /></label>
            </fieldset>
          </details>
        ))}

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer', flex: 1 }}>Save Changes</button>
          <button type="button" onClick={handleDownload} style={{ padding: '10px 20px', cursor: 'pointer', flex: 1, backgroundColor: '#28a745', color: 'white', border: 'none' }}>Download Banner</button>
        </div>
      </form>
    </div>
  );
};

export default EditBannerForm;