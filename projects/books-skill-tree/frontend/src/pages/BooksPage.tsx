import React, { useState } from 'react';
import { BookUpload } from '../components/BookUpload';
import { BookCollection } from '../components/BookCollection';

export const BooksPage: React.FC = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleBookAdded = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div>
      <BookUpload onBookAdded={handleBookAdded} />
      <BookCollection refresh={refreshKey} />
    </div>
  );
};
