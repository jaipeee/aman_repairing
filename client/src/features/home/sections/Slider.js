'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';

const items = [
  {
    "text": "Excellent service! Technician arrived on time and fixed my TV perfectly.",
    "name": "Rohit Sharma",
    "city": "Delhi",
    "image": "/images/avatar-rohit.jpg"
  },
  {
    "text": "Very professional and affordable service. Highly recommended!",
    "name": "Priya Verma",
    "city": "Delhi",
    "image": "/images/avatar-priya.jpg"
  },
  {
    "text": "Fast service and genuine parts. Really happy with Aman Repairing.",
    "name": "Amit Kumar",
    "city": "Delhi",
    "image": "/images/avatar-amit.jpg"
  },
  {
    "text": "My washing machine was repaired the same day. Fair price and neat work.",
    "name": "Neha Gupta",
    "city": "Delhi",
    "image": null
  },
  {
    "text": "AC was cooling again within an hour. Technician explained everything clearly.",
    "name": "Vikas Singh",
    "city": "Delhi",
    "image": null
  },
  {
    "text": "Good behaviour, genuine parts and the warranty card was given on the spot.",
    "name": "Sunita Rawat",
    "city": "Delhi",
    "image": null
  }
];

function move(el, direction) {
  const step = el.firstElementChild.offsetWidth + 20;
  const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
  el.scrollTo({ left: direction > 0 && atEnd ? 0 : el.scrollLeft + direction * step, behavior: 'smooth' });
}

export default function Slider() {
  const ref = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const timer = setInterval(() => move(ref.current, 1), 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const pause = () => setPaused(true);

  return (
    <div className="slider-wrap">
      <button type="button" className="arrow l" aria-label="Previous" onClick={() => move(ref.current, -1)}>
        <i className="fa-solid fa-chevron-left" />
      </button>
      <div className="slider" ref={ref} onMouseEnter={pause} onFocus={pause} onTouchStart={pause}>
        {items.map((item) => (
          <div className="tcard" key={item.name}>
            <i className="fa-solid fa-quote-left" />
            <p>{item.text}</p>
            <div className="who">
              {item.image && <img className="av" src={item.image} alt={item.name} width={42} height={42} />}
              <div>
                <b>{item.name}</b>
                <small>{item.city}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button type="button" className="arrow r" aria-label="Next" onClick={() => move(ref.current, 1)}>
        <i className="fa-solid fa-chevron-right" />
      </button>
    </div>
  );
}
