/* eslint-disable @next/next/no-img-element */
import { CallbackForm } from '@/features/leads';
import Link from 'next/link';

export default function Callback() {
  return (
    <section className="qcall" id="quick-call"><div className="wrap"><div className="qcall-box">
<div className="qcall-img"><img src="/images/quick-call.jpg" alt="Happy customers at home" loading="lazy" width="468" height="682" /></div>
<div className="qcall-body">
<span className="tag">— Get A Quick Call</span>
<h2>Request a Call Back From Our Team</h2>
<p>Leave your name and number and choose a time that suits you. Our team will call you to book your appliance repair.</p>
<CallbackForm />
<p className="qcall-note">By submitting, you agree to our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
</div>
</div></div></section>
  );
}
