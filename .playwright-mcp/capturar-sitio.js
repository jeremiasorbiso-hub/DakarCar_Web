async (page) => {
  const dir = 'C:/Users/jorbiso/AppData/Local/Temp/claude/s/435297116024/scratchpad/sitio/';
  const esperar = (ms) => page.waitForTimeout(ms);
  const mostrarTodo = async () => {
    await page.evaluate(async () => {
      document.getElementById('preloader')?.remove();
      for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      gsap.set('[data-reveal], .hero__eyebrow, .hero__title, .hero__lead, .hero__ctas, .hero__tags', { autoAlpha: 1, y: 0 });
      gsap.set('.hero__bar', { scaleX: 1 });
      window.scrollTo(0, 0);
    });
    await esperar(2200);
  };
  const errores = [];
  page.on('pageerror', (e) => errores.push(e.message));
  page.on('requestfailed', (r) => errores.push('falló ' + r.url()));

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://127.0.0.1:3457/');
  await page.evaluate(() => localStorage.setItem('tema', 'claro'));
  await page.reload(); await esperar(2600);
  await page.screenshot({ path: dir + 'hero.png' });
  await mostrarTodo();
  await page.screenshot({ path: dir + 'claro-completo.png', fullPage: true });
  await page.evaluate(() => window.scrollTo(0, 1200)); await esperar(500);
  await page.screenshot({ path: dir + 'nav-scroll.png' });
  await page.hover('.hero__ctas .btn--circ').catch(() => {});
  await page.click('#temaBtn'); await esperar(900);
  await page.screenshot({ path: dir + 'oscuro-completo.png', fullPage: true });
  const temaGuardado = await page.evaluate(() => localStorage.getItem('tema'));
  await page.click('#temaBtn'); await esperar(600);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload(); await esperar(2600);
  await page.screenshot({ path: dir + 'movil-hero.png' });
  await mostrarTodo();
  await page.screenshot({ path: dir + 'movil-completo.png', fullPage: true });
  await page.click('#burger'); await esperar(700);
  await page.screenshot({ path: dir + 'movil-menu.png' });
  await page.click('#burger'); await esperar(500);
  const overflowX = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  await page.setViewportSize({ width: 1440, height: 900 });
  return { errores, temaGuardado, overflowX };
}
