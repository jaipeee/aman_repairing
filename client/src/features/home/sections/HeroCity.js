'use client';

import useCity from '@/shared/city/useCity';

export default function HeroCity() {
  const [city] = useCity();

  return <span className="red">in {city}</span>;
}
