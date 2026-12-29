'use client';

import { useState } from 'react';

const faqs = [
  [
    "Do you provide doorstep service in Delhi?",
    "Yes, our technicians visit your home anywhere in Delhi NCR."
  ],
  [
    "Is there any warranty on repair?",
    "Yes, every repair comes with a service warranty. Details are shared before the work starts."
  ],
  [
    "How soon can a technician visit?",
    "In most cases a technician reaches you the same day."
  ],
  [
    "Do you use genuine spare parts?",
    "Yes, we only use genuine spare parts and share the part price up front."
  ],
  [
    "Which appliances do you repair?",
    "We repair ACs, refrigerators, washing machines, LED TVs, microwave ovens and water geysers."
  ],
  [
    "Which areas do you serve?",
    "We serve Delhi, Ghaziabad, Gurugram and Noida across Delhi NCR."
  ],
  [
    "Do you charge for a visit or inspection?",
    "Any visit or inspection charge is told to you when you book, and you get a quote before any repair work starts."
  ],
  [
    "How can I book a service?",
    "Call us, message us on WhatsApp or fill the Quick Call form. Our team will confirm your visit time."
  ]
];

function Item({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={open ? 'faq open' : 'faq'}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {question}
        <i className="fa-solid fa-plus" />
      </button>
      <div className="ans">{answer}</div>
    </div>
  );
}

export default function FaqList() {
  const half = Math.ceil(faqs.length / 2);
  return (
    <div className="faq-cols">
      {[faqs.slice(0, half), faqs.slice(half)].map((column, i) => (
        <div className="faq-col" key={i}>
          {column.map(([question, answer]) => (
            <Item key={question} question={question} answer={answer} />
          ))}
        </div>
      ))}
    </div>
  );
}
