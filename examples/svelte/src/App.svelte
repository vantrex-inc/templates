<script lang="ts">
  let orderCount = $state(0)

  const bakes = [
    { name: 'Morning bun', detail: 'Citrus sugar · laminated dough', price: '$5', tone: 'sunrise', icon: '01' },
    { name: 'Country sourdough', detail: 'Stone-milled rye · 24 hour ferment', price: '$12', tone: 'flour', icon: '02' },
    { name: 'Olive oil cake', detail: 'Blood orange · rosemary', price: '$8', tone: 'olive', icon: '03' },
  ]
</script>

<svelte:head>
  <title>Sunday — A neighborhood bakehouse</title>
  <meta name="description" content="Small-batch bread and pastry, made slowly in the heart of the neighborhood." />
</svelte:head>

<header class="site-header">
  <a class="brand" href="#top" aria-label="Sunday Bakehouse home">sunday<span>BAKEHOUSE</span></a>
  <nav aria-label="Main navigation">
    <a href="#menu">The menu</a>
    <a href="#story">Our story</a>
  </nav>
  <a class="order-link" href="#menu">Your basket <span>{orderCount}</span></a>
</header>

<main id="top">
  <section class="hero">
    <div class="hero-copy">
      <p class="eyebrow"><span></span> FRESH FROM THE OVEN, EVERY MORNING</p>
      <h1>Good things<br />take <em>time.</em></h1>
      <p class="hero-description">Slow mornings, warm bread, one more cup of coffee. Find your little corner of Sunday.</p>
      <a class="primary-link" href="#menu">See what&apos;s baking <span>↘</span></a>
    </div>
    <div class="hero-art" aria-label="Illustration of the Sunday bakehouse">
      <div class="sun-disc"></div>
      <div class="bread bread-one"></div>
      <div class="bread bread-two"></div>
      <span class="art-caption">BAKED WITH CARE<br />IN BROOKLYN, NY</span>
    </div>
  </section>

  <section class="menu-section" id="menu">
    <div class="section-title">
      <div>
        <p class="eyebrow">TODAY&apos;S LITTLE JOYS</p>
        <h2>From our oven</h2>
      </div>
      <p class="menu-note">A few favorites, made fresh<br />every single day.</p>
    </div>
    <div class="bake-grid">
      {#each bakes as bake}
        <article class="bake-card">
          <div class={`bake-art ${bake.tone}`}>
            <span class="bake-number">{bake.icon}</span>
            <span class="bake-shape" aria-hidden="true"></span>
          </div>
          <div class="bake-info">
            <div>
              <h3>{bake.name}</h3>
              <p>{bake.detail}</p>
            </div>
            <button type="button" aria-label={`Add ${bake.name} to basket`} onclick={() => orderCount += 1}>
              {bake.price} <span>+</span>
            </button>
          </div>
        </article>
      {/each}
    </div>
  </section>

  <section class="story-section" id="story">
    <span class="story-mark">S.</span>
    <div>
      <p class="eyebrow">A SMALL NOTE FROM US</p>
      <h2>Made by hand.<br /><em>Shared with love.</em></h2>
    </div>
    <p class="story-copy">We believe the best days begin around a table. Our tiny team rises before the sun to make honest bread, seasonal pastries, and a place that feels like yours.</p>
  </section>
</main>

<footer>
  <a class="brand" href="#top">sunday<span>BAKEHOUSE</span></a>
  <p>Come by 8am–3pm · 18 Wythe Ave, Brooklyn</p>
  <span>© Sunday Bakehouse 2025</span>
</footer>
