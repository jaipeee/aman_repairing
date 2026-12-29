import { SubscribeForm } from '@/features/subscribers';

export default function Subscribe() {
  return (
    <section style={{"paddingBottom": "70px"}}><div className="wrap"><div className="sub">
<i className="fa-solid fa-envelope-open-text" />
<div><h3>Subscribe for Latest Offers & Tips!</h3><p>Get exclusive discounts and appliance care tips!</p></div>
<SubscribeForm />
</div></div></section>
  );
}
