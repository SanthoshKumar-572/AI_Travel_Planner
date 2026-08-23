import React, { useState } from 'react';
import { getLocationImage } from '../../utils/imageUtils';

export const SmartImage = ({ src, alt = '', className = "h-44 w-full object-cover", category = 'place' }) => {
  const [hasError, setHasError] = useState(false);

  const fallback = getLocationImage(alt, category);

  return (
    <img
      src={!src || hasError ? fallback : src}
      alt={alt || 'Travel location'}
      loading="lazy"
      className={className}
      onError={() => setHasError(true)}
    />
  );
};
