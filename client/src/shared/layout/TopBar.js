'use client';

import { useSite } from '@/shared/config/SiteProvider';
import useCity from '@/shared/city/useCity';
import SocialLinks from './SocialLinks';

export default function TopBar() {
  const site = useSite();
  const [city, setCity] = useCity();

  return (
    <div className="topbar">
      <div className="wrap">
        <div className="tb-l">
          <span className="city">
            <i className="fa-solid fa-location-dot" />
            <select aria-label="Select your city" value={city} onChange={(e) => setCity(e.target.value)}>
              {site.cities.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          </span>
          <span>
            <i className="fa-regular fa-clock" />
            {site.hours}
          </span>
        </div>
        <SocialLinks className="soc" />
      </div>
    </div>
  );
}
