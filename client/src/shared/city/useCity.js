'use client';

import { useSyncExternalStore } from 'react';
import { site } from '@/shared/config/site';

const KEY = 'amanCity';
const listeners = new Set();
let selected = null;

const match = (value) => site.cities.find((city) => city.toLowerCase() === value?.toLowerCase());

// Order: the visitor's choice, then ?city= in the address, then the saved city.
function read() {
  if (selected) return selected;
  const fromUrl = match(new URLSearchParams(window.location.search).get('city'));
  if (fromUrl) return fromUrl;
  try {
    return match(window.localStorage.getItem(KEY)) || site.cities[0];
  } catch {
    return site.cities[0];
  }
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setCity(city) {
  selected = city;
  try {
    window.localStorage.setItem(KEY, city);
  } catch {}
  const url = new URL(window.location.href);
  url.searchParams.set('city', city.toLowerCase());
  window.history.replaceState(null, '', url);
  listeners.forEach((listener) => listener());
}

export default function useCity() {
  const city = useSyncExternalStore(subscribe, read, () => site.cities[0]);
  return [city, setCity];
}
