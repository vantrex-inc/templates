import { useState } from 'react'
import './App.css'

const weeklyBars = [32, 48, 41, 65, 53, 78, 60, 88, 70, 95, 74, 84]
const monthlyBars = [52, 45, 59, 38, 68, 61, 75, 58, 84, 72, 94, 80]

function App() {
  const [period, setPeriod] = useState<'7d' | '30d'>('7d')
  const bars = period === '7d' ? weeklyBars : monthlyBars

  return (
    <main>
      <header className="top-nav">
        <a className="brand" href="#home"><span className="brand-symbol">m</span>metricly</a>
        <nav aria-label="Main navigation">
          <a href="#product">Product</a>
          <a href="#stories">Customers</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <div className="nav-actions"><a className="login" href="#pricing">Log in</a><a className="nav-cta" href="#pricing">Get started <span>↗</span></a></div>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="hero-badge"><span></span> YOUR BUSINESS, IN BETTER FOCUS</p>
          <h1>Know what<br />moves your<br /><em>business.</em></h1>
          <p className="hero-description">The clearest picture of your growth, without the spreadsheet archaeology. One dashboard, all the right signals.</p>
          <div className="hero-buttons"><a className="primary-button" href="#pricing">Start your free trial <span>→</span></a><a className="secondary-button" href="#product"><span className="play">▶</span> Take a product tour</a></div>
          <div className="social-proof"><div className="faces"><span>J</span><span>S</span><span>M</span><span>+</span></div><p><strong>2,400+ teams</strong> found their signal.</p></div>
        </div>

        <div className="hero-product" id="product">
          <div className="product-halo"></div>
          <div className="product-panel">
            <div className="product-topbar"><div className="product-logo"><span>m</span> metricly <small>/ overview</small></div><div className="product-controls"><span className="control-dot"></span><span className="control-dot"></span><span className="product-avatar">A</span></div></div>
            <div className="product-content">
              <div className="dashboard-heading"><div><p>MONDAY, MAY 19</p><h2>Your business at a glance</h2></div><button type="button" className="date-filter">⌑ &nbsp; Last {period === '7d' ? '7 days' : '30 days'} &nbsp;⌄</button></div>
              <div className="stats-grid">
                <article className="stat"><span>Total revenue</span><strong>${period === '7d' ? '48,290' : '182,430'}</strong><small className="up">↗ 12.8% <i>vs. last period</i></small></article>
                <article className="stat"><span>Active customers</span><strong>{period === '7d' ? '1,284' : '5,836'}</strong><small className="up">↗ 8.2% <i>vs. last period</i></small></article>
              </div>
              <section className="chart-card" aria-label="Revenue chart">
                <div className="chart-head"><div><span>REVENUE OVER TIME</span><strong>${period === '7d' ? '48,290' : '182,430'} <small>USD</small></strong></div><div className="range-toggle" aria-label="Chart range">{(['7d', '30d'] as const).map((range) => <button key={range} type="button" aria-pressed={period === range} onClick={() => setPeriod(range)}>{range}</button>)}</div></div>
                <div className="chart"><div className="y-labels"><span>$50k</span><span>$35k</span><span>$20k</span><span>$5k</span></div><div className="chart-plot"><div className="chart-grid"><i></i><i></i><i></i><i></i></div><svg className="chart-line" viewBox="0 0 600 150" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#9b91fb" stopOpacity=".28" /><stop offset="100%" stopColor="#9b91fb" stopOpacity="0" /></linearGradient></defs><path d={period === '7d' ? 'M0 113 C40 105 53 66 100 78 S156 100 200 60 S254 67 300 48 S354 72 400 40 S458 60 500 32 S560 45 600 18 V150 H0Z' : 'M0 122 C42 92 55 108 100 84 S155 75 200 91 S255 55 300 70 S355 39 400 57 S460 30 500 42 S560 16 600 24 V150 H0Z'} fill="url(#chartFill)" /><path d={period === '7d' ? 'M0 113 C40 105 53 66 100 78 S156 100 200 60 S254 67 300 48 S354 72 400 40 S458 60 500 32 S560 45 600 18' : 'M0 122 C42 92 55 108 100 84 S155 75 200 91 S255 55 300 70 S355 39 400 57 S460 30 500 42 S560 16 600 24'} fill="none" stroke="#7669eb" strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg><div className="x-labels"><span>May 13</span><span>May 15</span><span>May 17</span><span>May 19</span></div></div></div>
                <div className="spark-bars" aria-hidden="true">{bars.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
              </section>
              <div className="product-foot"><span><i></i> All systems operational</span><span>Updated just now</span></div>
            </div>
          </div>
          <div className="floating-stat"><span className="floating-icon">↗</span><div><small>CONVERSION RATE</small><strong>4.86% <i>+0.9%</i></strong></div><span className="floating-spark">⌁</span></div>
        </div>
      </section>

      <section className="integrations">
        <p>PLAYS WELL WITH YOUR FAVORITE TOOLS</p>
        <div><span className="stripe-mark">S</span> stripe <b>◈</b> Shopify <b>◉</b> HubSpot <b>▰</b> Notion <b>✳</b> Slack</div>
      </section>

      <section className="feature-section">
        <div className="feature-heading"><p className="eyebrow">THE VIEW YOU&apos;VE BEEN MISSING</p><h2>Less reporting.<br /><em>More knowing.</em></h2><p>Good decisions start with a clear picture. Metricly puts your most important numbers right where you need them.</p></div>
        <div className="feature-grid">
          <article className="feature feature-purple"><span className="feature-icon">⌁</span><h3>Your whole story,<br />in one place.</h3><p>Bring your tools together. See how every part of your business connects.</p><div className="connected-dots"><i>▰</i><b>+</b><i>◈</i><b>+</b><i>◉</i><b>+</b><span>m</span></div></article>
          <article className="feature feature-yellow"><span className="feature-icon">✳</span><h3>Signals, not<br />spreadsheet noise.</h3><p>Spot meaningful changes early. Get a heads-up when your numbers shift.</p><div className="signal-chart"><span>THIS WEEK</span><i></i><i></i><i></i><i></i><i></i><b>↗</b></div></article>
          <article className="feature feature-blue"><span className="feature-icon">◎</span><h3>Made for the<br />whole team.</h3><p>Share a live view with the people who make the numbers happen.</p><div className="team-chips"><span>AM</span><span>SK</span><span>JT</span><b>+ 8</b></div></article>
        </div>
      </section>

      <section className="testimonial" id="stories"><p className="eyebrow">GOOD COMPANY</p><blockquote>“I spend less time pulling numbers and more time figuring out what to do with them. That&apos;s a pretty great trade.”</blockquote><div><span className="testimonial-avatar">JM</span><p><strong>Jamie Morgan</strong><small>Founder, Goodkind Goods</small></p></div></section>

      <section className="bottom-cta" id="pricing"><div className="cta-shape"></div><p className="eyebrow">READY WHEN YOU ARE</p><h2>Find your signal.</h2><p>Start with your data. Leave with a clearer next step.</p><a className="primary-button" href="mailto:hello@metricly.example">Get started for free <span>→</span></a><small>No credit card. No spreadsheet archaeology.</small></section>

      <footer><a className="brand" href="#home"><span className="brand-symbol">m</span>metricly</a><p>Clarity for the people building what&apos;s next.</p><span>© Metricly 2025</span></footer>
    </main>
  )
}

export default App
