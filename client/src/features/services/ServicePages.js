'use client';

import { useSite } from '@/shared/config/SiteProvider';
/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { CallbackForm } from '@/features/leads';
import { services } from '@/shared/config/site';
import { Banner } from '@/shared/layout/Banner';
import { details } from './data';
import './services.css';

function Grid() {
  const site = useSite();
  return (
    <div className="svc-grid">
      {services.map((s) => (
        <article className="svc" key={s.slug}>
          <div className="svc-img">
            <img src={`/images/services/${s.image}.jpg`} alt={s.name} />
          </div>
          <div className="svc-body">
            <h3>{s.name}</h3>
            <p>{details[s.slug][0]}</p>
            <div className="svc-btns">
              <Link className="btn" href={`/services/${s.slug}`}>View details</Link>
              <a className="btn wa" href={site.whatsappHref}>WhatsApp Now</a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ServiceList() {
  return (
    <main>
      <Banner title="Home Appliance Repair Services" text="Doorstep repair across Delhi NCR." />
      <section className="sec services">
        <div className="wrap">
          <Grid />
        </div>
      </section>
    </main>
  );
}

export function ServiceDetail({ slug }) {
  const site = useSite();
  const service = services.find((s) => s.slug === slug);
  const [intro, problems] = details[slug];
  return (
    <main>
      <Banner title={service.name} text={intro} />
      <section className="sec">
        <div className="wrap prose">
          <h2>Problems we look at</h2>
          <ul>
            {problems.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <h2>How it works</h2>
          <ol>
            <li>Book by call, WhatsApp or the form below.</li>
            <li>A technician visits at the agreed time.</li>
            <li>You get the diagnosis and price before work starts.</li>
          </ol>
          <p>
            <a className="btn" href={site.phoneHref}>Call {site.phone}</a>
          </p>
        </div>
      </section>
      <section className="qcall">
        <div className="wrap">
          <div className="qcall-box">
            <div className="qcall-img">
              <img src="/images/quick-call.jpg" alt="" />
            </div>
            <div className="qcall-body">
              <h2>Request a Call Back</h2>
              <CallbackForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
