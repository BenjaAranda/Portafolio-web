import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Six credentials show first; "Ver más" expands them (desktop) or opens a sheet (phones).
async function showAllCredentials(page: Page) {
  const more = page
    .locator('.mobile-collection-credentials')
    .getByRole('button', { name: 'Ver más', exact: true });
  if (await more.isVisible()) await more.click();
}

test('contact form sends through Formspree and keeps email fallback', async ({ page }) => {
  await page.route('https://formspree.io/f/xvkglanb', async (route) => {
    expect(route.request().method()).toBe('POST');
    const body = route.request().postData() || '';
    expect(body).toContain('Prueba de contacto');
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"next":"/"}' });
  });
  await page.goto('/es');
  const contact = page.locator('#contacto');
  const formBox = await contact.locator('.contact-form').boundingBox();
  const headingBox = await contact
    .getByRole('heading', { name: 'Contacto profesional' })
    .boundingBox();
  expect(formBox).not.toBeNull();
  expect(headingBox).not.toBeNull();
  expect(formBox!.y + formBox!.height).toBeLessThan(headingBox!.y);
  await expect(contact.getByRole('link', { name: /@/ })).toHaveAttribute(
    'href',
    'https://mail.google.com/mail/?view=cm&fs=1&to=benjamin.aranda.dev%40gmail.com',
  );
  await expect(contact.getByRole('link', { name: 'Abrir en Gmail' })).toHaveAttribute(
    'href',
    'https://mail.google.com/mail/?view=cm&fs=1&to=benjamin.aranda.dev%40gmail.com',
  );
  await contact.getByLabel('Nombre').fill('Nombre de prueba');
  await contact.getByLabel('Correo electrónico').fill('prueba@example.com');
  await contact.getByLabel('Asunto').fill('Prueba de contacto');
  await contact.getByLabel('Mensaje').fill('Este es un mensaje de prueba para el formulario.');
  await contact.getByRole('button', { name: 'Enviar mensaje' }).click();
  await expect(contact.locator('.contact-form-success')).toContainText(
    'Mensaje enviado correctamente',
  );
});

test('BecasFind has a working detail page and supplied links', async ({ page }) => {
  await page.goto('/es');
  await expect(
    page.locator('#contacto a[href="https://www.linkedin.com/in/benjaminarandadev/"]'),
  ).toBeVisible();
  await page
    .locator('.project-card')
    .filter({ has: page.getByRole('heading', { name: 'BecasFind', exact: true }) })
    .getByRole('link', { name: 'Explorar caso', exact: true })
    .click();
  await expect(page).toHaveURL(/\/es\/proyectos\/becasfind$/);
  await expect(page.locator('h1')).toHaveText('BecasFind');
  await expect(page.getByRole('link', { name: 'Ver en GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/BenjaAranda/BecasFind',
  );
  await expect(page.getByRole('link', { name: 'Ver sitio en vivo' })).toHaveAttribute(
    'href',
    /^https:\/\/becasfind\.vercel\.app\/?$/,
  );
});

test('header remains visible and layouts fit narrow phones and tablets', async ({ page }) => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/es');
    if (width <= 960) {
      await page.getByRole('button', { name: 'Abrir navegación' }).click();
      const mobileNav = page.locator('#mobile-nav');
      await expect(mobileNav).toBeVisible();
      await mobileNav.locator('a[href$="#capacidades"]').click();
    } else {
      await page.locator('.desktop-nav').getByRole('link', { name: 'Stack', exact: true }).click();
    }
    await expect
      .poll(async () =>
        page
          .locator('header.header')
          .evaluate((element) => Math.round(element.getBoundingClientRect().top)),
      )
      .toBe(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await expect
      .poll(async () =>
        page.locator('#capacidades').evaluate((element) => element.getBoundingClientRect().top),
      )
      .toBeGreaterThanOrEqual(76);
  }
});

test('junior profile exposes projects, skills and honest certification state', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('#perfil h1')).toHaveText('Benjamín Aranda');
  const portrait = page.locator('#perfil .profile-context .media img');
  await expect(portrait).toHaveAttribute('alt', /Benjamín Aranda/);
  await portrait.scrollIntoViewIfNeeded();
  await expect
    .poll(() => portrait.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0), {
      timeout: 15000,
    })
    .toBe(true);
  await expect(page.locator('#proyectos h2')).toHaveText('Proyectos');
  await expect(page.locator('#perfil')).toContainText('automatización de procesos');
  await expect(page.locator('#perfil')).not.toContainText('Android');
  await expect(page.locator('#perfil')).not.toContainText('MasterBase');
  await expect(page.locator('#capacidades h2')).toHaveText('Stack tecnológico');
  await expect(page.locator('#capacidades')).toContainText('Codex');
  await expect(page.locator('#capacidades')).toContainText('OpenCode');
  await expect(page.locator('#capacidades')).toContainText('Warp');
  const ai = page.locator('#capacidades .capability-row').filter({ hasText: 'AI - LLM' });
  for (const tool of ['Claude Code', 'MCP', 'Codex', 'OpenCode']) {
    await expect(
      ai.locator('.technology-tag').filter({ hasText: new RegExp(`^${tool}$`) }),
    ).toBeVisible();
  }
  await expect(page.locator('#capacidades .technology-fallback')).toHaveCount(0);
  await expect(page.locator('#certificaciones')).toContainText('Smartview Avanzado');
  await expect(page.locator('.credential-card')).toHaveCount(13);
  await expect(page.locator('#certificaciones')).toContainText('SQL and Relational Databases 101');
  await showAllCredentials(page);
  const sqlCertificate = page
    .locator('.credential-card')
    .filter({ hasText: 'SQL and Relational Databases 101' });
  await expect(sqlCertificate.getByRole('link', { name: 'Abrir certificado' })).toHaveAttribute(
    'href',
    /\.pdf$/,
  );
  await expect(
    page.locator('#certificaciones a[href="https://cert.efset.org/NEyEWs"]'),
  ).toHaveCount(1);
  await expect(page.locator('#trayectoria')).toContainText('Walmart Chile');
  await expect(page.locator('#trayectoria')).toContainText('Mar. – jul. 2026');
});

test('social logos load and selected project cards form an even responsive grid', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/es');
  for (const icon of await page
    .locator('.profile-social .social-mark, .social-links .social-mark')
    .all()) {
    await icon.scrollIntoViewIfNeeded();
    await expect
      .poll(() => icon.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
      .toBe(true);
    await expect(icon).toHaveAttribute('alt', '');
  }
  for (const route of ['/es', '/es/proyectos']) {
    await page.goto(route);
    const cards = page.locator('.project-grid .project-card');
    await expect(cards).toHaveCount(route === '/es' ? 4 : 7);
    if (route === '/es') {
      await expect(cards.locator('h3')).toHaveText([
        'BecasFind',
        'SIVIS',
        'LevelUP React',
        'CasosPrueba',
      ]);
      const endLink = page.locator('#proyectos .all-projects-end');
      await expect(endLink).toHaveText('Ver más');
      const endLinkDesktop = await endLink.boundingBox();
      const lastCardDesktop = await cards.last().boundingBox();
      expect(endLinkDesktop).not.toBeNull();
      expect(lastCardDesktop).not.toBeNull();
      expect(endLinkDesktop!.y).toBeGreaterThan(lastCardDesktop!.y + lastCardDesktop!.height);
    }
    const positions = await cards.evaluateAll((elements) =>
      elements.map((element) => {
        const { x, y, width, height } = element.getBoundingClientRect();
        return { x, y, width, height };
      }),
    );
    expect(Math.abs(positions[0].y - positions[1].y)).toBeLessThan(2);
    expect(Math.abs(positions[2].y - positions[3].y)).toBeLessThan(2);
    expect(Math.abs(positions[0].x - positions[2].x)).toBeLessThan(2);
    expect(Math.abs(positions[1].x - positions[3].x)).toBeLessThan(2);
    expect(Math.abs(positions[0].height - positions[1].height)).toBeLessThan(2);
    expect(Math.abs(positions[2].height - positions[3].height)).toBeLessThan(2);
    await page.setViewportSize({ width: 390, height: 844 });
    const mobile = await page.locator('.project-card:visible').evaluateAll((elements) =>
      elements.map((element) => {
        const { x, y, width } = element.getBoundingClientRect();
        return { x, y, width };
      }),
    );
    // On phones, home projects sit in one row that scrolls sideways.
    if (route === '/es') {
      expect(mobile.every(({ y }) => Math.abs(y - mobile[0].y) < 2)).toBe(true);
      expect(mobile[1].x).toBeGreaterThan(mobile[0].x);
    } else {
      expect(mobile.every(({ x }) => Math.abs(x - mobile[0].x) < 2)).toBe(true);
    }
    if (route === '/es') {
      const endLinkMobile = await page.locator('#proyectos .all-projects-end').boundingBox();
      expect(endLinkMobile).toBeNull();
    }
    expect(
      await page
        .locator('.project-grid')
        .evaluate((element) => element.scrollWidth > element.clientWidth),
    ).toBe(route === '/es');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await page.setViewportSize({ width: 1440, height: 900 });
  }
});

test('certificates expand and institutional logos load', async ({ page }) => {
  await page.goto('/es#certificaciones');
  await showAllCredentials(page);
  const cert = page
    .locator('.credential-card')
    .filter({ has: page.getByRole('heading', { name: 'Smartview Inicial', exact: true }) });
  await cert.getByRole('button', { name: 'Ver certificado' }).click();
  const dialog = page.getByRole('dialog', { name: 'Smartview Inicial' });
  await expect(dialog).toBeVisible();
  await expect(page).toHaveURL(/\/es#certificaciones$/);
  const image = dialog.locator('.media img');
  await expect(image).toBeVisible();
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
    .toBe(true);
  await dialog.getByRole('button', { name: 'Cerrar certificado' }).click();
  await expect(dialog).toBeHidden();
  for (const logo of await page.locator('.credential-issuer img').all()) {
    await logo.scrollIntoViewIfNeeded();
    await expect
      .poll(() => logo.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
      .toBe(true);
  }
  await expect(page.locator('body')).not.toContainText('Lo que hace que todo funcione');
  await expect(page.locator('body')).not.toContainText('Menos tareas repetitivas');
});

test('Excel and Power BI certificates open their reviewed downloadable PDFs', async ({
  page,
  request,
}) => {
  await page.goto('/es#certificaciones');
  for (const name of ['Excel – de intermedio a avanzado', 'Power BI']) {
    const card = page.locator('.credential-card').filter({
      has: page.getByRole('heading', { name, exact: true }),
    });
    const href = await card.getByRole('link', { name: 'Abrir certificado' }).getAttribute('href');
    expect(href).toMatch(/\.pdf$/);
    const response = await request.get(href!);
    expect(response.ok()).toBe(true);
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  }
});

test('IBM certification displays its issuer mark', async ({ page }) => {
  await page.goto('/es#certificaciones');
  await showAllCredentials(page);
  const ibm = page
    .locator('.credential-card')
    .filter({ has: page.getByRole('heading', { name: 'SQL and Relational Databases 101' }) });
  const mark = ibm.locator('.credential-issuer img');
  await expect(mark).toHaveAttribute('src', '/brands/ibm.svg');
  await mark.scrollIntoViewIfNeeded();
  await expect
    .poll(() => mark.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
    .toBe(true);
});

test('credential cards stay compact and mobile collections expand', async ({ page }) => {
  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto('/es#certificaciones');
    const desktop = viewport.width > 700;
    const cards = page.locator('.credential-card:visible');
    // Both show the six featured credentials first; phones in a carousel.
    await expect(cards).toHaveCount(6);
    await expect(cards.locator('h3').first()).toHaveText('Power BI');
    await expect(cards.locator('h3').nth(5)).toHaveText(
      'Certificación de Módulo en Programación Fullstack',
    );
    const heights = await cards.evaluateAll((items) =>
      items.map((item) => item.getBoundingClientRect().height),
    );
    expect(Math.max(...heights) - Math.min(...heights)).toBeLessThan(2);
    expect(Math.max(...heights)).toBeLessThan(desktop ? 400 : 460);
    const credentials = page.locator('.mobile-collection-credentials');
    if (desktop) {
      await credentials.getByRole('button', { name: 'Ver más', exact: true }).click();
      await expect(cards).toHaveCount(13);
      await credentials.getByRole('button', { name: 'Ver menos', exact: true }).click();
      await expect(cards).toHaveCount(6);
    } else {
      const grid = page.locator('.credential-grid');
      expect(await grid.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
      expect(await grid.evaluate((el) => getComputedStyle(el).scrollSnapType)).toContain('x');
      // "Ver más" opens every certification in a sheet over the page.
      await credentials.getByRole('button', { name: 'Ver más', exact: true }).click();
      const sheet = page.getByRole('dialog', { name: 'Todas las certificaciones' });
      await expect(sheet).toBeVisible();
      await expect(sheet.locator('.credential-card:visible')).toHaveCount(13);
      expect(await sheet.evaluate((el) => getComputedStyle(el).position)).toBe('fixed');
      await sheet.getByRole('button', { name: 'Cerrar certificaciones' }).click();
      await expect(sheet).toBeHidden();
      await expect(cards).toHaveCount(6);
    }
    if (!desktop) {
      await expect(page.locator('.project-card:visible')).toHaveCount(4);
      await page.getByRole('link', { name: 'Mostrar todos los proyectos', exact: true }).click();
      await expect(page).toHaveURL(/\/es\/proyectos$/);
      await expect(page.locator('.project-card:visible')).toHaveCount(7);
    }
  }
});

test('stack tools have distinct labels and learning icons', async ({ page }) => {
  await page.goto('/es#capacidades');
  const stack = page.locator('#capacidades');
  const sql = stack.locator('.technology-tag').filter({ hasText: /^SQL$/ });
  const postgres = stack.locator('.technology-tag').filter({ hasText: /^PostgreSQL$/ });
  await expect(sql.locator('svg')).toBeVisible();
  expect(await sql.locator('svg').innerHTML()).not.toBe(await postgres.locator('svg').innerHTML());
  // Learned tools moved to their groups; only Power BI stays in progress.
  await expect(stack.locator('.learning-panel .technology-tag')).toHaveCount(1);
  await expect(
    stack.locator('.capability-row .technology-tag').filter({ hasText: /^Power BI$/ }),
  ).toBeVisible();
  await expect(
    stack
      .locator('.learning-panel .technology-tag')
      .filter({ hasText: /^Power BI$/ })
      .locator('img'),
  ).toHaveAttribute('src', '/brands/tech/power-bi.svg');
  expect(
    await stack
      .locator('.capability-row:last-child')
      .evaluate((element) => getComputedStyle(element).borderBottomWidth),
  ).toBe('1px');
  expect(await sql.evaluate((element) => getComputedStyle(element).borderTopWidth)).toBe('1px');
});

test('project previews fill their cards unless cropping would lose text', async ({ page }) => {
  for (const route of ['/es', '/es/proyectos']) {
    await page.goto(route);
    const cards = page.locator('.project-card');
    await expect(cards).toHaveCount(route === '/es' ? 4 : 7);
    for (const card of await cards.all()) {
      const title = (await card.locator('h3').textContent())?.trim() ?? '';
      await expect(card.locator('.media img')).toHaveCSS(
        'object-fit',
        title === 'CasosPrueba' ? 'contain' : 'cover',
      );
    }
  }
});

test('all documented projects have real images and bilingual detail pages', async ({ page }) => {
  for (const locale of ['es', 'en']) {
    for (const slug of [
      'becasfind',
      'sivis',
      'levelup-react',
      'levelup-mobile',
      'casos-prueba',
      'departamento-t7',
      'portafolio-web',
    ]) {
      await page.goto(`/${locale}/${locale === 'es' ? 'proyectos' : 'projects'}/${slug}`);
      const images = page.locator('.case-page .media img');
      expect(await images.count()).toBeGreaterThan(0);
      if (slug === 'sivis') {
        await expect(images).toHaveCount(9);
        await expect(page.locator('.case-page')).toContainText(
          locale === 'es' ? '9 procesos automáticos' : '9 active automated processes',
        );
      }
      for (const image of await images.all()) {
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
          .toBe(true);
        await expect(image).toHaveAttribute('alt', /.+/);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
    }
  }
});

test('Spanish and English pages load and switch language', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await expect(page).toHaveURL(/\/es$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Benjamín Aranda');
  await page.getByRole('link', { name: 'Read in English' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Benjamín Aranda');
  expect(errors).toEqual([]);
});
test('project index, localized navigation and 404', async ({ page }) => {
  await page.goto('/es');
  await page.getByRole('link', { name: 'Explorar proyectos', exact: true }).click();
  await expect(page).toHaveURL(/\/es\/proyectos$/);
  await page.getByRole('link', { name: 'Read in English' }).click();
  await expect(page).toHaveURL(/\/en\/projects$/);
  const response = await page.goto('/en/projects/does-not-exist');
  expect(response?.status()).toBe(404);
});
test('project pages provide a clear route back home without arrow icons', async ({ page }) => {
  await page.goto('/es/proyectos');
  const home = page.getByRole('link', { name: 'Volver al inicio', exact: true });
  await expect(home).toBeVisible();
  await expect(home.locator('svg')).toHaveCount(0);
  await page.goto('/es/proyectos/becasfind');
  await expect(page.getByRole('link', { name: 'Volver al inicio', exact: true })).toBeVisible();
  await expect(page.locator('.case-navigation svg')).toHaveCount(0);
});
test('project images open at full size without a separate gallery button', async ({ page }) => {
  await page.goto('/es/proyectos/becasfind');
  const imageLinks = page.locator('.project-figure .project-image-link');
  await expect(imageLinks).toHaveCount(11);
  await expect(page.getByText('Abrir imagen completa', { exact: true })).toHaveCount(0);
  for (const link of await imageLinks.all()) {
    const href = await link.getAttribute('href');
    expect(href).toBeTruthy();
    await expect(link.locator('img')).toHaveCount(1);
  }
});
test('returning home restores the previous portfolio position', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 760 });
  await page.goto('/es');
  const card = page
    .locator('#proyectos .project-card')
    .filter({ has: page.getByRole('heading', { name: 'BecasFind', exact: true }) });
  await card.scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 120));
  const previous = await page.evaluate(() => window.scrollY);
  expect(previous).toBeGreaterThan(300);
  await card.getByRole('link', { name: 'Explorar caso', exact: true }).click();
  await expect(page).toHaveURL(/\/es\/proyectos\/becasfind$/);
  await page.getByRole('link', { name: 'Volver al inicio', exact: true }).click();
  await expect(page).toHaveURL(/\/es$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(previous - 8);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(previous + 8);
});
test('English portfolio exposes a downloadable translated CV and no development banner', async ({
  page,
  request,
}) => {
  await page.goto('/en');
  await expect(page.getByText('Development preview', { exact: false })).toHaveCount(0);
  const cvLinks = page.getByRole('link', { name: 'View CV', exact: true });
  expect(await cvLinks.count()).toBeGreaterThan(0);
  for (const link of await cvLinks.all()) {
    const href = await link.getAttribute('href');
    expect(href).toMatch(
      /^(\/documents\/cv-benjamin-aranda-2026-en\.pdf|https:\/\/cdn\.sanity\.io\/files\/[^?#]+\.pdf)$/,
    );
    const response = await request.get(href!);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toContain('application/pdf');
    expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
  }
});
test('desktop and mobile navigation include education', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/es');
  await expect(page.locator('.desktop-nav').getByRole('link', { name: 'Formación' })).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Abrir navegación' }).click();
  await expect(page.locator('#mobile-nav').getByRole('link', { name: 'Formación' })).toBeVisible();
});
test('mobile stack cards and all-projects action stay compact', async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/es');
    const heading = await page.locator('#proyectos .profile-section-heading').boundingBox();
    const title = await page.locator('#proyectos .profile-section-heading h2').boundingBox();
    const button = await page
      .locator('.profile-section-heading .all-projects-button')
      .boundingBox();
    expect(heading).not.toBeNull();
    expect(button).not.toBeNull();
    expect(title).not.toBeNull();
    expect(button!.width).toBeLessThan(125);
    expect(Math.abs(button!.y + button!.height / 2 - title!.y - title!.height / 2)).toBeLessThan(3);
    expect(Math.abs(button!.x + button!.width - heading!.x - heading!.width)).toBeLessThan(2);
    const colors = await page.evaluate(() => {
      const profile = getComputedStyle(document.querySelector('.profile-stage')!);
      const buttons = [
        ...document.querySelectorAll<HTMLAnchorElement>('#proyectos .all-projects-button'),
      ];
      return {
        profile: profile.backgroundColor,
        buttons: buttons.map((item) => getComputedStyle(item).backgroundColor),
      };
    });
    expect(colors.buttons).toEqual([colors.profile, colors.profile]);
  }
  const stackCards = await page.locator('#capacidades .capability-row').evaluateAll((items) =>
    items.map((item) => {
      const card = item.getBoundingClientRect();
      const heading = item.firstElementChild!.getBoundingClientRect();
      const tools = item.querySelector('.capability-tools')!.getBoundingClientRect();
      return {
        width: card.width,
        height: card.height,
        toolsGap: tools.top - heading.bottom,
        clipped: item.scrollHeight > item.clientHeight,
      };
    }),
  );
  expect(stackCards).toHaveLength(8);
  expect(stackCards.every(({ width, height }) => width <= 390 && height < width)).toBe(true);
  expect(stackCards.every(({ toolsGap }) => toolsGap < 20)).toBe(true);
  expect(stackCards.every(({ clipped }) => !clipped)).toBe(true);
});
test('section navigation scrolls smoothly and indicates the active section', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/es');
  await page.locator('.desktop-nav').getByRole('link', { name: 'Certificaciones' }).click();
  await expect(page).toHaveURL(/#certificaciones$/);
  await expect(page.locator('.desktop-nav [aria-current="location"]')).toHaveText(
    'Certificaciones',
  );
  await expect
    .poll(() =>
      page.locator('#certificaciones').evaluate((element) => element.getBoundingClientRect().top),
    )
    .toBeLessThan(150);
  await page.locator('#proyectos').scrollIntoViewIfNeeded();
  await expect(page.locator('.desktop-nav [aria-current="location"]')).toHaveText('Proyectos');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Abrir navegación' }).click();
  await expect(page.locator('#mobile-nav [aria-current="location"]')).toHaveText('Proyectos');
});
test('preview is not indexed and offers the verified email with Gmail action', async ({
  page,
  request,
}) => {
  await page.goto('/es');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(
    page.locator(
      'a[href="https://mail.google.com/mail/?view=cm&fs=1&to=benjamin.aranda.dev%40gmail.com"]',
    ),
  ).toHaveCount(2);
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('User-Agent: LinkedInBot');
  expect(robots).toContain('Allow: /');
  expect(robots).toContain('Disallow: /');
  expect((await request.post('/api/revalidate', { data: { _type: 'project' } })).status()).toBe(
    503,
  );
});
test('public pages have no WCAG A/AA violations', async ({ page }) => {
  for (const url of ['/es', '/en', '/es/proyectos', '/en/privacy']) {
    await page.goto(url);
    // Pages rise in with a short entrance animation; check the settled page.
    await page.waitForFunction(() =>
      document.getAnimations().every((animation) => animation.playState !== 'running'),
    );
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  }
});
test('mobile menu works and viewport does not overflow', async ({ page, isMobile }) => {
  await page.goto('/es');
  if (isMobile) {
    const menu = page.getByRole('button', { name: 'Abrir navegación' });
    await menu.click();
    await expect(page.locator('button[aria-controls="mobile-nav"]')).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await page.locator('#mobile-nav').getByRole('link', { name: 'Perfil' }).click();
    await expect(page.locator('#mobile-nav')).toHaveCount(0);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
