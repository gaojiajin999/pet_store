"use client";

import { FormEvent, useEffect, useState } from "react";
import Image from "next/image";

const slideCount = 3;

export default function HomePageClient() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [formNote, setFormNote] = useState("");

  const showSlide = (index: number) => {
    setCurrentSlide((index + slideCount) % slideCount);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slideCount);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") || "您好";
    const service = data.get("service");
    setFormNote(`${name}，已收到 ${service} 预约信息。门店会尽快与您确认具体时间。`);
    form.reset();
  };

  return (
    <>
      <header className="topbar">
          <a className="brand" href="#home" aria-label="沐爪星球首页">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path d="M8.7 10.4c1.1 0 2-.9 2-2.1s-.9-2.2-2-2.2-2 .9-2 2.2.9 2.1 2 2.1Zm6.6 0c1.1 0 2-.9 2-2.1s-.9-2.2-2-2.2-2 .9-2 2.2.9 2.1 2 2.1ZM6 14.3c0-1 .8-1.8 1.8-1.8.8 0 1.5.5 1.8 1.2.4.9 1.3 1.5 2.4 1.5s2-.6 2.4-1.5c.3-.7 1-1.2 1.8-1.2 1 0 1.8.8 1.8 1.8 0 2.6-2.7 4.6-6 4.6s-6-2-6-4.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
            <span>沐爪星球</span>
          </a>
          <nav className="nav" aria-label="主导航">
            <a href="#services">服务</a>
            <a href="#pricing">套餐</a>
            <a href="#process">流程</a>
            <a href="#reviews">口碑</a>
            <a href="#contact">到店</a>
          </nav>
          <a className="header-cta" href="#booking">
            <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M7 3v3m10-3v3M4.5 9.2h15M6.5 5h11A2.5 2.5 0 0 1 20 7.5v10A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-10A2.5 2.5 0 0 1 6.5 5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
            立即预约
          </a>
        </header>
      
        <main>
          <section className="hero" id="home">
            <div className="hero-carousel" aria-label="店内环境轮播图">
              <figure className={`hero-slide ${currentSlide === 0 ? "is-active" : ""}`}>
                <Image src="/assets/salon-reception.png" alt="中国高端宠物洗护店的前台接待区，暖木、玉绿色点缀和整洁货架" width={1692} height={929} priority />
                <figcaption>前台接待区 · 到店评估与等候</figcaption>
              </figure>
              <figure className={`hero-slide ${currentSlide === 1 ? "is-active" : ""}`}>
                <Image src="/assets/salon-grooming-zone.png" alt="中国高端宠物洗护店的开放洗护区，专业浴缸、修剪台和整洁护理工具" width={1693} height={929} />
                <figcaption>开放洗护区 · 专业设备与分区护理</figcaption>
              </figure>
              <figure className={`hero-slide ${currentSlide === 2 ? "is-active" : ""}`}>
                <Image src="/assets/salon-cat-room.png" alt="中国高端宠物洗护店的猫咪安静护理区，柔和灯光、独立柜体和低压护理空间" width={1693} height={929} />
                <figcaption>猫咪安静护理区 · 独立低压空间</figcaption>
              </figure>
            </div>
            <div className="hero-content">
              <p className="eyebrow">猫狗洗护 · 美容修剪 · 皮毛护理</p>
              <h1>把每一次洗护，做成毛孩子的舒适小旅行</h1>
              <p className="hero-copy">沐爪星球为猫咪和狗狗提供分区洗护、低压吹干、造型修剪与敏感皮肤护理。透明报价，预约到店，过程可视。</p>
              <div className="hero-actions">
                <a className="primary-btn" href="#booking">
                  <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  预约洗护
                </a>
                <a className="secondary-btn" href="#pricing">
                  <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M8 7h8M7 12h10M9 17h6M5 3h14v18l-3-2-4 2-4-2-3 2V3Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  查看套餐
                </a>
              </div>
              <div className="hero-stats" aria-label="门店亮点">
                <div className="hero-stat">
                  <strong>12,000+</strong>
                  <span>累计服务宠物</span>
                </div>
                <div className="hero-stat">
                  <strong>4.9/5</strong>
                  <span>顾客真实评分</span>
                </div>
                <div className="hero-stat">
                  <strong>1 对 1</strong>
                  <span>预约制洗护</span>
                </div>
              </div>
            </div>
            <div className="carousel-controls" aria-label="切换店内环境图片">
              <button className="carousel-arrow" type="button" data-carousel-prev aria-label="上一张店内环境图" onClick={() => showSlide(currentSlide - 1)}>
                <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <div className="carousel-dots" role="tablist" aria-label="店内区域">
                <button className={`carousel-dot ${currentSlide === 0 ? "is-active" : ""}`} type="button" data-carousel-dot="0" role="tab" aria-selected={currentSlide === 0} aria-label="前台接待区" onClick={() => showSlide(0)}></button>
                <button className={`carousel-dot ${currentSlide === 1 ? "is-active" : ""}`} type="button" data-carousel-dot="1" role="tab" aria-selected={currentSlide === 1} aria-label="开放洗护区" onClick={() => showSlide(1)}></button>
                <button className={`carousel-dot ${currentSlide === 2 ? "is-active" : ""}`} type="button" data-carousel-dot="2" role="tab" aria-selected={currentSlide === 2} aria-label="猫咪安静护理区" onClick={() => showSlide(2)}></button>
              </div>
              <button className="carousel-arrow" type="button" data-carousel-next aria-label="下一张店内环境图" onClick={() => showSlide(currentSlide + 1)}>
                <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </section>
      
          <section className="section" id="services">
            <div className="section-inner">
              <div className="section-head">
                <div>
                  <p className="section-kicker">Services</p>
                  <h2>从清洁到造型，都有清楚步骤</h2>
                </div>
                <p className="section-desc">按宠物性格、毛量、皮肤状态和生活习惯定制洗护方案，减少等待和交叉接触。</p>
              </div>
              <div className="service-grid">
                <article className="service-card">
                  <div className="service-icon">
                    <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 13c3-7 13-7 16 0M7 13v5h10v-5M9 9l-2-4m8 4 2-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3>基础净洗</h3>
                  <p>温和清洁、耳眼护理、足底修剪、指甲打磨和低噪吹干，适合日常养护。</p>
                </article>
                <article className="service-card">
                  <div className="service-icon">
                    <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m4 20 5.6-5.6M14 4l6 6-8.5 8.5a2.1 2.1 0 0 1-3 0l-3-3a2.1 2.1 0 0 1 0-3L14 4Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3>美容修剪</h3>
                  <p>泰迪、比熊、博美、长毛猫等常见造型修剪，兼顾美观和日常打理难度。</p>
                </article>
                <article className="service-card">
                  <div className="service-icon">
                    <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21c4.5-3.2 7-6.7 7-10.4A6.6 6.6 0 0 0 12 4a6.6 6.6 0 0 0-7 6.6C5 14.3 7.5 17.8 12 21Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3>皮毛 SPA</h3>
                  <p>针对换毛、干燥、打结和异味问题，提供深层梳理、护毛和舒缓护理。</p>
                </article>
                <article className="service-card">
                  <div className="service-icon">
                    <svg className="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v11M8 19v-7h8v7M9 9h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3>猫咪专场</h3>
                  <p>独立安静时段，减少犬吠干扰；可根据猫咪耐受度调整节奏和护理项目。</p>
                </article>
              </div>
            </div>
          </section>
      
          <section className="section band" id="pricing">
            <div className="section-inner">
              <div className="section-head">
                <div>
                  <p className="section-kicker">Pricing</p>
                  <h2>清楚报价，到店不绕弯</h2>
                </div>
                <p className="section-desc">以下为参考价，最终按体型、毛量、打结程度和宠物配合度确认。</p>
              </div>
              <div className="price-grid">
                <article className="price-card">
                  <span className="price-label">日常护理</span>
                  <h3>清爽净洗</h3>
                  <div className="price">¥88 <small>起</small></div>
                  <ul>
                    <li>洗澡、吹干、基础梳毛</li>
                    <li>耳眼清洁与指甲修整</li>
                    <li>适合短毛犬猫与定期洗护</li>
                  </ul>
                  <a className="secondary-btn" href="#booking">选择套餐</a>
                </article>
                <article className="price-card featured">
                  <span className="price-label">人气推荐</span>
                  <h3>精致美容</h3>
                  <div className="price">¥168 <small>起</small></div>
                  <ul>
                    <li>净洗护理加全身造型修剪</li>
                    <li>足底、腹底、脸部细节整理</li>
                    <li>完成后赠送护理建议</li>
                  </ul>
                  <a className="primary-btn" href="#booking">预约此项</a>
                </article>
                <article className="price-card">
                  <span className="price-label">深度护理</span>
                  <h3>皮毛 SPA</h3>
                  <div className="price">¥228 <small>起</small></div>
                  <ul>
                    <li>深层梳理与护毛护理</li>
                    <li>适合长毛、换毛和轻度打结</li>
                    <li>可加购牙齿清洁与除味</li>
                  </ul>
                  <a className="secondary-btn" href="#booking">选择套餐</a>
                </article>
              </div>
            </div>
          </section>
      
          <section className="section" id="process">
            <div className="section-inner split">
              <div>
                <p className="section-kicker">Process</p>
                <h2>预约制流程，宠物少等一会儿</h2>
                <div className="timeline">
                  <div className="step">
                    <span className="step-num">01</span>
                    <div>
                      <h3>到店评估</h3>
                      <p>先确认体型、皮肤、毛结、情绪和禁忌事项，再给出项目建议。</p>
                    </div>
                  </div>
                  <div className="step">
                    <span className="step-num">02</span>
                    <div>
                      <h3>分区洗护</h3>
                      <p>犬猫独立区域，用品一客一消毒，洗护过程可通过门店窗口查看。</p>
                    </div>
                  </div>
                  <div className="step">
                    <span className="step-num">03</span>
                    <div>
                      <h3>护理交付</h3>
                      <p>完成后说明毛发、耳道、皮肤和牙齿状态，并给出居家护理建议。</p>
                    </div>
                  </div>
                </div>
              </div>
      
              <form className="booking" id="booking" onSubmit={handleSubmit}>
                <h3>预约到店</h3>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="name">您的称呼</label>
                    <input id="name" name="name" placeholder="例如：林女士" required />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">联系电话</label>
                    <input id="phone" name="phone" inputMode="tel" placeholder="用于确认时间" required />
                  </div>
                  <div className="field">
                    <label htmlFor="pet">宠物类型</label>
                    <select id="pet" name="pet">
                      <option>小型犬</option>
                      <option>中大型犬</option>
                      <option>短毛猫</option>
                      <option>长毛猫</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="service">想预约</label>
                    <select id="service" name="service">
                      <option>清爽净洗</option>
                      <option>精致美容</option>
                      <option>皮毛 SPA</option>
                      <option>猫咪专场</option>
                    </select>
                  </div>
                  <div className="field full">
                    <label htmlFor="message">补充说明</label>
                    <textarea id="message" name="message" placeholder="例如：怕吹风、最近有打结、希望周末上午"></textarea>
                  </div>
                </div>
                <button className="primary-btn" type="submit" style={{ width: "100%", marginTop: "18px" }}>提交预约信息</button>
                <p className="form-note" id="formNote" aria-live="polite">{formNote}</p>
              </form>
            </div>
          </section>
      
          <section className="section band" id="reviews">
            <div className="section-inner">
              <div className="section-head">
                <div>
                  <p className="section-kicker">Reviews</p>
                  <h2>被夸得最多的是耐心和干净</h2>
                </div>
                <p className="section-desc">真实门店风格的顾客反馈模块，可直接替换为你的大众点评、小红书或微信评价内容。</p>
              </div>
              <div className="review-grid">
                <article className="review-card">
                  <div className="stars">♥♥♥♥♥</div>
                  <p>家里柯基以前洗澡很紧张，这次工作人员会先陪它熟悉环境，吹干也没有硬来，回家香香软软。</p>
                  <div className="reviewer">
                    <span className="avatar">陈</span>
                    <div><strong>陈小姐</strong><span>柯基 · 精致美容</span></div>
                  </div>
                </article>
                <article className="review-card">
                  <div className="stars">♥♥♥♥♥</div>
                  <p>长毛猫打结处理得很细，没有一上来就剃光。店里猫区安静，透明玻璃能看到过程，放心。</p>
                  <div className="reviewer">
                    <span className="avatar" style={{ background: "var(--teal)" }}>周</span>
                    <div><strong>周先生</strong><span>布偶猫 · 皮毛 SPA</span></div>
                  </div>
                </article>
                <article className="review-card">
                  <div className="stars">♥♥♥♥♥</div>
                  <p>价格提前说明，洗完还讲了耳朵和皮肤要注意什么。不是流水线，很适合固定来做护理。</p>
                  <div className="reviewer">
                    <span className="avatar" style={{ background: "var(--gold)" }}>许</span>
                    <div><strong>许女士</strong><span>贵宾犬 · 清爽净洗</span></div>
                  </div>
                </article>
              </div>
            </div>
          </section>
      
          <section className="section" id="contact">
            <div className="section-inner">
              <div className="section-head">
                <div>
                  <p className="section-kicker">Visit</p>
                  <h2>下班后和周末，都能安排</h2>
                </div>
                <p className="section-desc">建议提前 1 天预约，节假日和猫咪专场建议提前 3 天锁定时间。</p>
              </div>
              <div className="info-grid">
                <article className="info-panel">
                  <h3>营业时间</h3>
                  <p>周一至周五 10:00-20:00<br />周六至周日 09:30-21:00</p>
                </article>
                <article className="info-panel">
                  <h3>门店地址</h3>
                  <p>无锡市滨湖区人才公寓109号<br />近太湖城人才公寓服务中心</p>
                </article>
                <article className="info-panel">
                  <h3>预约电话</h3>
                  <p>021-8866-5200<br />微信同号：muzhua-pet</p>
                </article>
              </div>
              <div className="map" aria-label="门店地图示意">
                <Image src="/assets/wuxi-binhu-store-map.png" alt="无锡市滨湖区人才公寓109号宠物店位置手绘地图" width={1536} height={1024} />
                <div className="map-label">
                  <strong>沐爪星球宠物洗护</strong>
                  <span>无锡市滨湖区人才公寓109号 · 近太湖城人才公寓服务中心</span>
                </div>
              </div>
            </div>
          </section>
        </main>
      
        <footer>
          <div className="footer-inner">
            <strong>沐爪星球宠物洗护</strong>
            <p>干净、温和、可预约的社区宠物护理店</p>
          </div>
        </footer>
    </>
  );
}
