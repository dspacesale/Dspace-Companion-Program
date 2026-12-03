import Link from 'next/link';
import { Header, Footer, VenueImage } from '@/components/site';
import { program, venues, faqs } from '@/lib/content';
export default function Home(){return <><Header/><main id="main">
<section className="hero"><div className="hero-top"><p className="eyebrow">{program.name} - CREATIVE DISTRICT for beauty makers.</p><span className="location">TP. HỒ CHÍ MINH, VIỆT NAM</span></div><div className="hero-heading"><h1>Ý tưởng của bạn.<br/>Không gian <span>của chúng ta.</span></h1><span className="hero-asterisk" aria-hidden="true">✳︎</span></div><div className="hero-bottom"><p>Dspace đồng hành cùng những ý tưởng sáng tạo và nghệ thuật.<br/>Một không gian để bạn thử nghiệm, chia sẻ và đưa ý tưởng đến gần hơn với công chúng.</p><Link className="button" href="/apply">Gửi dự án của bạn <span>↗</span></Link></div><div className="hero-photo"><VenueImage id="ring" alt="The Ring tại Dspace với vòng sáng trung tâm và bố trí triển lãm"/><div className="photo-caption"><span>MỘT KHÔNG GIAN. NHIỀU KHẢ NĂNG.</span><a href="#about">Khám phá chương trình ↓</a></div></div></section>
<section id="about" className="section about"><div className="section-label"><span>01 / CHƯƠNG TRÌNH</span><span className="tiny-star">✳︎</span></div><div><h2>Những điều thú vị<br/>cần một nơi để <em>bắt đầu.</em></h2><div className="about-copy"><p>Một triển lãm khiến người xem muốn tham gia. Một buổi trình diễn mở ra góc nhìn khác. Một workshop để mọi người cùng thử, cùng tạo.</p><p>{program.name} là dự án Dspace tạo ra để đồng hành cùng kiến trúc sư, nhà thiết kế và cộng đồng sáng tạo làm việc với vật liệu, sản phẩm và không gian. Thông qua các triển lãm, workshop và hoạt động tương tác, Dspace mong muốn những ý tưởng sẽ đến gần hơn với công chúng, để người tham dự có thể trực tiếp khám phá, trải nghiệm và trao đổi cùng tác giả.</p></div></div></section>
<section id="who" className="section who"><div className="section-label">02 / DÀNH CHO AI</div><div className="who-heading"><h2>Bạn có một ý tưởng<br/>muốn đưa ra thế giới?</h2><p>Không giới hạn ở các lĩnh vực cụ thể. Điều Dspace quan tâm là góc nhìn riêng và trải nghiệm bạn muốn tạo ra tại không gian.</p></div><div className="audience-grid">{[{n:'01',t:'Nhà thiết kế',d:'Thiết kế sản phẩm, đồ họa, không gian và những thực hành liên ngành.',s:'↗'},{n:'02',t:'Nghệ sĩ',d:'Nghệ thuật thị giác, trình diễn, sắp đặt và các hình thức thử nghiệm.',s:'✳︎'},{n:'03',t:'Studio & tập thể',d:'Những nhóm sáng tạo muốn kết nối ý tưởng với một cộng đồng.',s:'◉'},{n:'04',t:'Tài năng mới',d:'Những tiếng nói mới, với một đề xuất rõ ràng và tinh thần chủ động.',s:'⌁'}].map(x=><article key={x.n}><div className="audience-top"><span>{x.n}</span><span className="audience-symbol">{x.s}</span></div><h3>{x.t}</h3><p>{x.d}</p></article>)}</div><p className="who-note">Dspace ưu tiên ý tưởng nguyên bản, có tương tác và để lại dấu ấn — vượt ra ngoài một buổi trưng bày sản phẩm thông thường.</p></section>
<section id="offer" className="section offer">
  <div className="section-label">03 / DSPACE ĐỒNG HÀNH</div>
  <div className="offer-layout">
    <div>
      <h2>Bạn tạo trải nghiệm.<br/>Dspace góp<br/><em>không gian.</em></h2>
      <Link className="text-link" href="/apply">Kể cho Dspace về dự án của bạn ↗</Link>
    </div>
    <div className="offer-details">
      <article>
        <span className="offer-number">01</span>
        <div>
          <h3>Sảnh và tiện ích sẵn có</h3>
          <p>Dspace tài trợ sảnh được duyệt, bao gồm:</p>
          <ul className="support-list">
            <li>Sử dụng không gian sự kiện đã được phê duyệt.</li>
            <li>Hệ thống chiếu sáng và điều hòa sẵn có.</li>
            <li>Hệ thống âm thanh, TV và các thiết bị khác hiện có tại sảnh, tùy từng không gian.</li>
          </ul>
          <p className="support-note">Tiện ích và thiết bị đi kèm tùy từng sảnh, được xác nhận khi thống nhất kế hoạch.</p>
        </div>
      </article>
      <article>
        <span className="offer-number">02</span>
        <div>
          <h3>Hỗ trợ bổ sung theo dự án</h3>
          <p>Tùy vào ý tưởng, trải nghiệm dành cho người tham dự và tính khả thi của dự án, Dspace có thể xem xét tài trợ thêm:</p>
          <ul className="support-list">
            <li><strong>Âm thanh và ánh sáng chuyên nghiệp</strong> — thiết bị kỹ thuật bổ sung phục vụ trình diễn và các hình thức sự kiện đặc thù.</li>
            <li><strong>Nội thất và thiết bị sự kiện</strong> — bàn, ghế và thiết bị bổ sung phù hợp với nhu cầu tổ chức.</li>
            <li><strong>Thời gian setup và miễn phí liên quan</strong> — thêm thời gian setup và miễn các khoản phí quản lý, vận hành địa điểm theo thỏa thuận.</li>
          </ul>
          <p className="support-note">Hỗ trợ bổ sung được xem xét riêng cho từng dự án, không tự động bao gồm trong gói tài trợ.</p>
        </div>
      </article>
      <div className="policy">
        <h4>Thống nhất trước sự kiện</h4>
        <ul className="support-list">
          <li>Dspace và đơn vị tổ chức xác nhận các hạng mục tài trợ, thời gian sử dụng và chi phí còn lại, nếu có.</li>
          <li>Sảnh cuối cùng được lựa chọn dựa trên sự phù hợp của dự án và lịch trống.</li>
          <li>Đơn vị tổ chức chịu trách nhiệm về nội dung sáng tạo, sản xuất, nhân sự, setup và vận hành sự kiện.</li>
        </ul>
      </div>
    </div>
  </div>
</section>
<section id="spaces" className="section spaces"><div className="section-label">04 / THE SPACE</div><div className="section-heading"><h2>Ba không gian.<br/>Một điểm khởi đầu.</h2><p>Cấu trúc, vật liệu và cá tính riêng.<br/>Chờ một cách sử dụng mới từ bạn.</p></div><div className="venue-grid">{venues.map(v=><article className="venue" key={v.name}><VenueImage id={v.image} alt={`Không gian ${v.name} tại Dspace`}/><div className="venue-title"><h3>{v.name}</h3><span>↗</span></div><div className="venue-meta"><ul className="venue-event-types" aria-label={`Loại sự kiện tại ${v.name}`}>{(v.eventRows ?? [v.eventTypes.slice(0,2),v.eventTypes.slice(2)].filter(types=>types.length>0).map(types=>types.join(" · "))).map((row,index)=><li key={index}>{row}</li>)}</ul><span className="venue-capacity">{v.capacity}</span></div><p>{v.description}</p></article>)}</div></section>
<section id="process" className="section process">
  <div className="section-label">05 / CÁCH THAM GIA</div>
  <h2>Từ ý tưởng<br/>đến trải nghiệm chung.</h2>
  <div className="steps process-steps">
    <article>
      <span className="step-number">01</span>
      <h3>Chia sẻ ý tưởng</h3>
      <p>Gửi đề xuất qua <Link className="text-link" href="/apply">biểu mẫu D13</Link> hoặc email <a className="text-link" href={`mailto:${program.email}`}>{program.email}</a>.</p>
      <ul className="process-list">
        <li><strong>Ý tưởng dự án</strong> — điều bạn muốn thực hiện hoặc chia sẻ.</li>
        <li><strong>Đội ngũ thực hiện</strong> — giới thiệu, thông tin liên hệ và portfolio, nếu có.</li>
        <li><strong>Đối tượng và quy mô</strong> — dự án dành cho ai và số người tham dự dự kiến.</li>
        <li><strong>Kế hoạch tổ chức</strong> — ngày mong muốn, ngày thay thế, thời gian setup và tháo dỡ.</li>
        <li><strong>Nhu cầu hỗ trợ</strong> — sảnh, thiết bị, nhân sự hoặc chi phí cần hỗ trợ, kèm ngân sách dự kiến.</li>
      </ul>
      <p className="process-note">Bạn có thể đính kèm hình ảnh, phác thảo hoặc đường dẫn để minh họa ý tưởng.</p>
    </article>
    <article>
      <span className="step-number">02</span>
      <h3>Sàng lọc và đánh giá</h3>
      <p>Dspace sàng lọc và đánh giá đề xuất dựa trên tính nguyên bản, trải nghiệm người tham dự, tính khả thi và mức độ phù hợp với chương trình, không gian.</p>
      <p className="process-note"><strong>Dspace phản hồi trong vòng 45 ngày kể từ khi nhận đề xuất.</strong></p>
    </article>
    <article>
      <span className="step-number">03</span>
      <h3>Trao đổi hợp tác</h3>
      <p>Dspace liên hệ với các dự án được chọn để trao đổi hợp tác và thống nhất gói tài trợ.</p>
      <ul className="process-list">
        <li>Xác nhận sảnh và lịch tổ chức sự kiện.</li>
        <li>Thống nhất các hạng mục tài trợ, thời gian sử dụng và chi phí còn lại, nếu có.</li>
        <li>Cùng xác định trách nhiệm và kế hoạch thực hiện.</li>
      </ul>
    </article>
  </div>
  <aside className="schedule-notes" aria-labelledby="schedule-title">
    <h3 id="schedule-title">Lưu ý về lịch tổ chức và thay đổi</h3>
    <ul className="process-list">
      <li><strong>Chốt lịch trước sự kiện ít nhất 30 ngày.</strong> Hai bên thống nhất trước ngày tổ chức, thời gian setup và tháo dỡ.</li>
      <li><strong>Thông báo thay đổi trước ít nhất 15 ngày.</strong> Chỉ thay đổi trong trường hợp bất khả kháng hoặc không thể tránh khỏi. Nếu tình huống phát sinh sát ngày, bên cần thay đổi thông báo cho bên còn lại sớm nhất có thể.</li>
      <li><strong>Cùng phối hợp khi có thay đổi.</strong> Hai bên cần linh hoạt và thông cảm với nhau. Dspace có các hoạt động vận hành diễn ra song song nên không thể bảo đảm giữ nguyên lịch trong mọi tình huống. Lịch thay thế phụ thuộc vào khả năng bố trí và thỏa thuận của hai bên.</li>
    </ul>
  </aside>
</section>
<section id="faq" className="section faq"><div><div className="section-label">06 / CÂU HỎI THƯỜNG GẶP</div><h2>Một vài điều<br/>bạn muốn biết.</h2><p>Vẫn còn thắc mắc?<br/><a className="text-link" href={`mailto:${program.email}`}>Viết cho Dspace ↗</a></p></div><div className="faq-list">{faqs.map(f=><details key={f.q}><summary>{f.q}<span className="faq-icon" aria-hidden="true"/></summary><p>{f.a}</p></details>)}</div></section>
<section className="final-cta"><p className="eyebrow">LET’S MAKE ROOM FOR SOMETHING NEW.</p><h2>Ý tưởng tiếp theo<br/>có thể là <em>của bạn.</em></h2><Link className="button cream-button" href="/apply">Gửi dự án cho Dspace <span>↗</span></Link><span className="cta-star" aria-hidden="true">✳︎</span></section>
</main><Footer/></>}
