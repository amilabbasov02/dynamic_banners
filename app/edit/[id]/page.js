'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import EditBannerForm from '../../components/EditBannerForm';
import Link from 'next/link';

const EditBannerPage = () => {
  const { id } = useParams();

  return (
    <div style={{ padding: '20px' }}>
      <Link href="/">{`<- Back to Home`}</Link>
      <EditBannerForm bannerId={id} />
    </div>
  );
};

export default EditBannerPage;