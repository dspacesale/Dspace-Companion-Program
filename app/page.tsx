import Link from 'next/link';
import { Header, Footer, VenueImage } from '@/components/site';
import { program, venues, faqs } from '@/lib/content';
export default function Home(){return <><Header/><main id="main">
<section className="hero"><div className="hero-top"><p className="eyebrow">DSPACE / {program.name.toUpperCase()}</p><span className="location">HO CHI MINH CITY, VIETNAM</span></div><div className="hero-heading"><h1>Your idea.<br/>A space <span>to make it happen.</span></h1><span className="hero-asterisk" aria-hidden="true">✳︎</span></div><div className="hero-bottom"><p>Dspace supports new creative projects.<br/>You bring the idea. Dspace makes room for it.</p><Link className="button" href="/apply">Submit your project <span>↗</span></Link></div><div className="hero-photo"><VenueImage id="ring" alt="The Ring at Dspace, featuring its central light installation and an exhibition layout"/><div className="photo-caption"><span>ONE SPACE. MANY POSSIBILITIES.</span><a href="#about">Explore D13 ↓</a></div></div></section>
<section id="about" className="section about"><div className="section-label"><span>01 / ABOUT D13</span><span className="tiny-star">✳︎</span></div><div><h2>Interesting things<br/>need a place <em>to begin.</em></h2><div className="about-copy"><p>An exhibition that invites participation. A performance that opens up a different perspective. A workshop where people can experiment and make things together.</p><p>{program.name} is a project created by Dspace to support architects, designers and creative communities working with materials, products and spaces. Through exhibitions, workshops and interactive activities, Dspace aims to bring ideas closer to the public, inviting people to explore, experience and engage directly with their creators.</p></div></div></section>
<section id="who" className="section who"><div className="section-label">02 / WHO CAN APPLY</div><div className="who-heading"><h2>Have an idea<br/>you want to share?</h2><p>There are no fixed disciplinary boundaries. Dspace is interested in your perspective and the experience you want to create in the space.</p></div><div className="audience-grid">{[{n:'01',t:'Designers',d:'Product, graphic and spatial design, and interdisciplinary practices.',s:'↗'},{n:'02',t:'Artists',d:'Visual art, performance, installation and experimental practices.',s:'✳︎'},{n:'03',t:'Studios & collectives',d:'Creative teams looking to connect their ideas with a community.',s:'◉'},{n:'04',t:'Emerging talents',d:'New voices with a clear proposal and the initiative to bring it to life.',s:'⌁'}].map(x=><article key={x.n}><div className="audience-top"><span>{x.n}</span><span className="audience-symbol">{x.s}</span></div><h3>{x.t}</h3><p>{x.d}</p></article>)}</div><p className="who-note">Dspace looks for original, participatory ideas that leave a lasting impression, going beyond a conventional product showcase.</p></section>
<section id="offer" className="section offer">
  <div className="section-label">03 / WHAT DSPACE OFFERS</div>
  <div className="offer-layout">
    <div>
      <h2>You create the experience.<br/>Dspace provides<br/><em>the space.</em></h2>
      <Link className="text-link" href="/apply">Tell Dspace about your project ↗</Link>
    </div>
    <div className="offer-details">
      <article>
        <span className="offer-number">01</span>
        <div>
          <h3>Venue &amp; Existing Amenities</h3>
          <p>Dspace sponsors the selected hall, including:</p>
          <ul className="support-list">
            <li>Use of the approved event space.</li>
            <li>Existing lighting and air conditioning.</li>
            <li>In-house sound systems, TVs and other equipment, where available.</li>
          </ul>
          <p className="support-note">Available amenities vary by hall and will be confirmed during planning.</p>
        </div>
      </article>
      <article>
        <span className="offer-number">02</span>
        <div>
          <h3>Additional Project Support</h3>
          <p>Depending on the project’s concept, audience experience and feasibility, Dspace may also sponsor:</p>
          <ul className="support-list">
            <li><strong>Professional sound &amp; lighting</strong> — additional technical equipment for performances and specialised formats.</li>
            <li><strong>Furniture &amp; event equipment</strong> — additional tables, chairs and equipment suited to the event.</li>
            <li><strong>Extended setup &amp; fee waivers</strong> — additional setup time and waivers of agreed venue administration and operating fees.</li>
          </ul>
          <p className="support-note">Additional support is considered individually and is not automatically included.</p>
        </div>
      </article>
      <div className="policy">
        <h4>Agreed Before the Event</h4>
        <ul className="support-list">
          <li>Dspace and the organiser confirm all sponsored items, usage periods and any remaining costs.</li>
          <li>Final venue selection depends on project suitability and availability.</li>
          <li>Organisers remain responsible for creative content, production, staffing, setup and event operations.</li>
        </ul>
      </div>
    </div>
  </div>
</section>
<section id="spaces" className="section spaces"><div className="section-label">04 / THE SPACES</div><div className="section-heading"><h2>Three spaces.<br/>One starting point.</h2><p>Distinct structures, materials and character.<br/>Waiting for your interpretation.</p></div><div className="venue-grid">{venues.map(v=><article className="venue" key={v.name}><VenueImage id={v.image} alt={`${v.name} event space at Dspace`}/><div className="venue-title"><h3>{v.name}</h3><span>↗</span></div><div className="venue-meta"><span>{v.label}</span><span>{v.capacity}</span></div><p>{v.description}</p></article>)}</div></section>
<section id="process" className="section process">
  <div className="section-label">05 / HOW IT WORKS</div>
  <h2>From an idea<br/>to a shared experience.</h2>
  <div className="steps process-steps">
    <article>
      <span className="step-number">01</span>
      <h3>Share your idea</h3>
      <p>Apply through the <Link className="text-link" href="/apply">D13 form</Link> or email <a className="text-link" href={`mailto:${program.email}`}>{program.email}</a>.</p>
      <ul className="process-list">
        <li><strong>Project idea</strong> — what you want to create or share.</li>
        <li><strong>Project team</strong> — introduction, contact and portfolio, if available.</li>
        <li><strong>Audience &amp; scale</strong> — who it is for and expected attendance.</li>
        <li><strong>Event plan</strong> — preferred and alternative dates, setup and teardown time.</li>
        <li><strong>Support needed</strong> — venue, equipment, staffing or costs you need help with, plus your estimated budget.</li>
      </ul>
      <p className="process-note">Attach images, sketches or links to help illustrate your idea.</p>
    </article>
    <article>
      <span className="step-number">02</span>
      <h3>Review &amp; assessment</h3>
      <p>Dspace screens and evaluates proposals for originality, audience experience, feasibility and alignment with the programme and venue.</p>
      <p className="process-note"><strong>You will receive a response within 45 days of submission.</strong></p>
    </article>
    <article>
      <span className="step-number">03</span>
      <h3>Shape the collaboration</h3>
      <p>Dspace contacts shortlisted applicants to discuss the collaboration and agree on the sponsorship package.</p>
      <ul className="process-list">
        <li>Confirm the venue and event schedule.</li>
        <li>Agree on sponsored items, usage periods and any remaining costs.</li>
        <li>Define responsibilities and the execution plan together.</li>
      </ul>
    </article>
  </div>
  <aside className="schedule-notes" aria-labelledby="schedule-title">
    <h3 id="schedule-title">Planning &amp; schedule changes</h3>
    <ul className="process-list">
      <li><strong>Confirm at least 30 days before the event.</strong> Both parties agree on the event date and setup and teardown schedule in advance.</li>
      <li><strong>Give at least 15 days’ notice of changes.</strong> Changes should be limited to force majeure or other unavoidable circumstances. If these arise at shorter notice, notify the other party as soon as possible.</li>
      <li><strong>Work through changes together.</strong> Both parties are expected to be flexible and understanding. Dspace runs other activities in parallel, so confirmed dates cannot be guaranteed in every circumstance, and an alternative date remains subject to availability and mutual agreement.</li>
    </ul>
  </aside>
</section>
<section id="faq" className="section faq"><div><div className="section-label">06 / FAQ</div><h2>A few things<br/>you might want to know.</h2><p>Still have a question?<br/><a className="text-link" href={`mailto:${program.email}`}>Write to Dspace ↗</a></p></div><div className="faq-list">{faqs.map(f=><details key={f.q}><summary>{f.q}<span className="faq-icon" aria-hidden="true"/></summary><p>{f.a}</p></details>)}</div></section>
<section className="final-cta"><p className="eyebrow">LET’S MAKE ROOM FOR SOMETHING NEW.</p><h2>The next idea<br/>could be <em>yours.</em></h2><Link className="button cream-button" href="/apply">Submit your project to Dspace <span>↗</span></Link><span className="cta-star" aria-hidden="true">✳︎</span></section>
</main><Footer/></>}
