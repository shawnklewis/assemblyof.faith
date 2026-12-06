// Everything the full church page does, in whichever language the page is
// written in. Both / and /es/visita.html load this file, so a fix here
// reaches the English and the Spanish reader at once.
//
// Every word a visitor can read lives in WORDS below, keyed by the <html lang>
// of the page. Nothing else in this file should contain a sentence.
(() => {
'use strict';

const WORDS = {
  en: {
    locale: 'en-TT',
    addressCopied: 'Address copied.',
    addressManual: 'Select the address above to copy it.',
    inServiceUntil: end => 'Regular service scheduled now, until ' + end,
    nextService: (day, time) => 'Next regular service: ' + day + ' at ' + time,
    whenAt: (day, time) => day + ' at ' + time,
    closingNow: end => 'Five Rivers, Arouca · in service now, until ' + end,
    closingNext: (day, time) => 'Five Rivers, Arouca · ' + day + ' at ' + time,
    liveNow: 'We are in service right now',
    liveNowDetail: end => 'Five Rivers, Arouca · until ' + end,
    liveAnyMinute: 'Starting any minute',
    liveSoon: minutes => 'Starting in ' + minutes + ' minutes',
    liveSoonDetail: time => 'Five Rivers, Arouca · ' + time,
    serviceBarNow: end => 'Service on now · until ' + end,
    serviceBarNext: (day, time) => 'Next service · ' + day + ' at ' + time,
    icsSummary: 'Faith Assembly International - Five Rivers service',
    icsDescription: 'Regular service. Check the church for schedule changes.',
    locationCopied: 'Location link copied.',
    locationManual: 'Open the location from the locations list and copy the page link.',
    emailCopied: 'Email address copied.',
    emailManual: 'Select care@assemblyof.faith to copy it.',
    sermonCopied: 'Sermon link copied.',
    sermonManual: 'Use the YouTube link to share this sermon.',
    siteCopied: 'Website link copied.',
    siteManual: 'Copy the website link from your address bar.',
    copyWebsite: 'Copy website link',
    atlasGo: name => 'Go to ' + name + ' on this page',
    inviteCopied: 'Copied. Paste it anywhere you like.',
    inviteShareFailed: 'That didn’t open — try WhatsApp, or copy the words.',
    inviteCopyFailed: 'Couldn’t copy — select the words above instead.',
    prayerRoom: limit => 'Room for ' + limit + ' characters.',
    prayerLeft: left => left + ' characters left. Keep going by phone if you need more room.',
    prayerSubject: 'Prayer request',
    prayerSubjectPrivate: 'Prayer request (confidential)',
    prayerOpening: 'Please pray about this:',
    prayerPrivateLine: 'Please keep this between me and the pastoral team.',
    prayerThanksNamed: name => 'Thank you,\n' + name,
    prayerThanks: 'Thank you.',
    enquiryLocations: {
      any: 'Any location', 'five-rivers': 'Five Rivers', brazil: 'Brazil', arena: 'Arena',
    },
    enquiryTopics: {
      'planning-a-visit': 'Planning a visit', 'service-times': 'Service times',
      accessibility: 'Accessibility', parking: 'Parking and drop-off', group: 'Visiting with a group',
    },
    enquiryQuestions: {
      'planning-a-visit': 'Could you share what I should know before visiting?',
      'service-times': 'Could you confirm the service times for my planned visit?',
      accessibility: 'Who can I ask about access arrangements before I visit?',
      parking: 'Where should I park or arrange a drop-off?',
      group: 'Who should I contact about visiting with a group?',
    },
    enquiryGreeting: 'Hello,',
    enquiryThanks: 'Thank you.',
    siteTitle: 'Faith Assembly International',
  },
  es: {
    locale: 'es',
    addressCopied: 'Dirección copiada.',
    addressManual: 'Selecciona la dirección de arriba para copiarla.',
    inServiceUntil: end => 'Estamos en el culto ahora, hasta las ' + end,
    nextService: (day, time) => 'Próximo culto: ' + day + ', a las ' + time,
    whenAt: (day, time) => day + ', a las ' + time,
    closingNow: end => 'Five Rivers, Arouca · en el culto ahora, hasta las ' + end,
    closingNext: (day, time) => 'Five Rivers, Arouca · ' + day + ', a las ' + time,
    liveNow: 'Estamos en el culto ahora mismo',
    liveNowDetail: end => 'Five Rivers, Arouca · hasta las ' + end,
    liveAnyMinute: 'Empieza en cualquier momento',
    liveSoon: minutes => 'Empieza en ' + minutes + ' minutos',
    liveSoonDetail: time => 'Five Rivers, Arouca · ' + time,
    serviceBarNow: end => 'Culto ahora · hasta las ' + end,
    serviceBarNext: (day, time) => 'Próximo culto · ' + day + ', a las ' + time,
    icsSummary: 'Faith Assembly International - culto en Five Rivers',
    icsDescription: 'Culto habitual. Consulta con la iglesia por si hay cambios.',
    locationCopied: 'Enlace de la sede copiado.',
    locationManual: 'Abre la sede en la lista de sedes y copia el enlace de la página.',
    emailCopied: 'Dirección de correo copiada.',
    emailManual: 'Selecciona care@assemblyof.faith para copiarla.',
    sermonCopied: 'Enlace de las prédicas copiado.',
    sermonManual: 'Usa el enlace de YouTube para compartir esta prédica.',
    siteCopied: 'Enlace del sitio copiado.',
    siteManual: 'Copia el enlace desde la barra de direcciones.',
    copyWebsite: 'Copiar el enlace del sitio',
    atlasGo: name => 'Ir a ' + name + ' en esta página',
    inviteCopied: 'Copiado. Pégalo donde quieras.',
    inviteShareFailed: 'No se abrió — prueba con WhatsApp, o copia el texto.',
    inviteCopyFailed: 'No se pudo copiar — selecciona el texto de arriba.',
    prayerRoom: limit => 'Caben ' + limit + ' caracteres.',
    prayerLeft: left => 'Quedan ' + left + ' caracteres. Si necesitas más espacio, cuéntanoslo por teléfono.',
    prayerSubject: 'Petición de oración',
    prayerSubjectPrivate: 'Petición de oración (confidencial)',
    prayerOpening: 'Por favor oren por esto:',
    prayerPrivateLine: 'Por favor, que quede entre el equipo pastoral y yo.',
    prayerThanksNamed: name => 'Gracias,\n' + name,
    prayerThanks: 'Gracias.',
    enquiryLocations: {
      any: 'Cualquier sede', 'five-rivers': 'Five Rivers', brazil: 'Brazil', arena: 'Arena',
    },
    enquiryTopics: {
      'planning-a-visit': 'Planear una visita', 'service-times': 'Horarios de los cultos',
      accessibility: 'Accesibilidad', parking: 'Estacionamiento y llegada', group: 'Venir en grupo',
    },
    enquiryQuestions: {
      'planning-a-visit': '¿Qué debería saber antes de visitarlos?',
      'service-times': '¿Me pueden confirmar el horario del culto para la visita que tengo pensada?',
      accessibility: '¿Con quién puedo hablar sobre accesibilidad antes de ir?',
      parking: '¿Dónde estaciono, o dónde me pueden dejar?',
      group: '¿Con quién hablo para ir con un grupo?',
    },
    enquiryGreeting: 'Hola,',
    enquiryThanks: 'Gracias.',
    siteTitle: 'Faith Assembly International',
  },
};

const S = WORDS[(document.documentElement.lang || 'en').slice(0, 2)] || WORDS.en;
const CARE = 'care@assemblyof.faith';
const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const canonical = () => one('link[rel="canonical"]').href;

// ----------------------------------------------------------- copy an address
if (navigator.clipboard?.writeText) {
  for (const button of all('[data-copy-address]')) {
    const card = document.getElementById(button.dataset.copyAddress);
    const address = card.querySelector('address');
    const feedback = button.nextElementSibling;
    button.parentElement.hidden = false;
    button.addEventListener('click', async () => {
      feedback.textContent = '';
      try {
        await navigator.clipboard.writeText(address.innerText.replace(/\s*\n\s*/g, ', '));
        feedback.textContent = S.addressCopied;
      } catch {
        feedback.textContent = S.addressManual;
      }
    });
  }
}

// -------------------------------------------------------- the schedule clock
// A Date whose UTC fields hold Trinidad's civil time, so none of the
// arithmetic below has to care about the reader's own timezone.
function trinidadClock() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Port_of_Spain', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date());
  const civil = Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
  return new Date(Date.UTC(civil.year, civil.month - 1, civil.day, civil.hour, civil.minute));
}
function findNextRegularService(includeCurrent = false, weekday = null) {
  const clock = trinidadClock();
  const times = all('.service-schedule [data-weekday]').map(row => {
    const [[hour, minute], [endHour, endMinute]] =
      [...row.querySelectorAll('time')].map(item => item.dateTime.split(':').map(Number));
    const duration = (endHour - hour) * 60 + endMinute - minute;
    return { weekday: Number(row.dataset.weekday), hour, minute, duration };
  });
  return times.filter(time => weekday === null || time.weekday === weekday).map(time => {
    const date = new Date(clock);
    date.setUTCDate(date.getUTCDate() + (time.weekday - date.getUTCDay() + 7) % 7);
    date.setUTCHours(time.hour, time.minute, 0, 0);
    const thisWeekEnd = date.getTime() + time.duration * 60000;
    const current = includeCurrent && date <= clock && clock.getTime() < thisWeekEnd;
    if (date < clock && !current) date.setUTCDate(date.getUTCDate() + 7);
    return { date, duration: time.duration, current };
  }).sort((a, b) => a.date - b.date)[0];
}
const serviceDay = new Intl.DateTimeFormat(S.locale, { weekday: 'long', month: 'short', day: 'numeric', timeZone: 'UTC' });
const serviceTime = new Intl.DateTimeFormat(S.locale, { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'UTC' });

const hasSchedule = () => Boolean(one('.service-schedule [data-weekday]'));
const calendarDay = one('[data-calendar-day]');
const selectedWeekday = () => (!calendarDay || calendarDay.value === 'all') ? null : Number(calendarDay.value);
const scheduleNote = one('[data-next-service]');
const liveBand = one('[data-live-now]');

function refreshLiveBand({ date, end, current }) {
  if (!liveBand) return;
  const headline = liveBand.querySelector('[data-live-headline]');
  const detail = liveBand.querySelector('[data-live-detail]');
  const minutesAway = Math.round((date.getTime() - trinidadClock().getTime()) / 60000);
  if (current) {
    liveBand.classList.remove('livenow-soon');
    headline.textContent = S.liveNow;
    detail.textContent = S.liveNowDetail(serviceTime.format(end));
    liveBand.hidden = false;
  } else if (minutesAway > 0 && minutesAway <= 90) {
    liveBand.classList.add('livenow-soon');
    headline.textContent = minutesAway <= 1 ? S.liveAnyMinute : S.liveSoon(minutesAway);
    detail.textContent = S.liveSoonDetail(serviceTime.format(date));
    liveBand.hidden = false;
  } else {
    liveBand.hidden = true;
  }
}

function refreshSchedule() {
  if (!hasSchedule()) return;
  const { date, duration, current } = findNextRegularService(true);
  const end = new Date(date.getTime() + duration * 60000);
  const stamp = one('[data-calendar-date]');
  if (stamp) {
    const upcoming = findNextRegularService(false, selectedWeekday());
    stamp.textContent = S.whenAt(serviceDay.format(upcoming.date), serviceTime.format(upcoming.date));
  }
  if (scheduleNote) {
    scheduleNote.textContent = current
      ? S.inServiceUntil(serviceTime.format(end))
      : S.nextService(serviceDay.format(date), serviceTime.format(date));
    scheduleNote.hidden = false;
  }
  const closing = one('[data-closing-when]');
  if (closing) {
    closing.textContent = current
      ? S.closingNow(serviceTime.format(end))
      : S.closingNext(serviceDay.format(date), serviceTime.format(date));
  }
  refreshLiveBand({ date, end, current });
}
refreshSchedule();
window.addEventListener('pageshow', refreshSchedule);
window.setInterval(() => { if (document.visibilityState === 'visible') refreshSchedule(); }, 30000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') refreshSchedule();
});

// -------------------------------------------------- one service, to calendar
const calendarButton = one('[data-calendar-service]');
if (calendarButton && calendarDay && hasSchedule()
    && 'download' in document.createElement('a') && typeof URL.createObjectURL === 'function') {
  calendarButton.hidden = false;
  calendarDay.parentElement.hidden = false;
  calendarDay.addEventListener('change', refreshSchedule);
  one('[data-calendar-date]').hidden = false;
  calendarButton.addEventListener('click', () => {
    const stamp = value => value.toISOString().replace(/[-:]|\.\d{3}/g, '');
    const local = value => stamp(value).slice(0, -1);
    const { date, duration } = findNextRegularService(false, selectedWeekday());
    const end = new Date(date.getTime() + duration * 60000);
    const lines = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Faith Assembly International//Visit//EN',
      'BEGIN:VTIMEZONE', 'TZID:America/Port_of_Spain', 'BEGIN:STANDARD', 'DTSTART:19120101T000000',
      'TZOFFSETFROM:-0400', 'TZOFFSETTO:-0400', 'TZNAME:AST', 'END:STANDARD', 'END:VTIMEZONE',
      'BEGIN:VEVENT', 'UID:five-rivers-' + local(date) + '@assemblyof.faith', 'DTSTAMP:' + stamp(new Date()),
      'DTSTART;TZID=America/Port_of_Spain:' + local(date), 'DTEND;TZID=America/Port_of_Spain:' + local(end),
      'SUMMARY:' + S.icsSummary,
      'LOCATION:Corner of Range Road and Eastern Main Road\\, Arouca',
      'DESCRIPTION:' + S.icsDescription,
      'URL:https://assemblyof.faith/#five-rivers', 'END:VEVENT', 'END:VCALENDAR', '',
    ];
    const url = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'faith-assembly-five-rivers.ics';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

const printVisit = one('[data-print-visit]');
if (printVisit) {
  printVisit.hidden = false;
  printVisit.addEventListener('click', () => window.print());
}

// --------------------------------------------------------- share a location
if (navigator.share || navigator.clipboard?.writeText) {
  for (const button of all('[data-share-location]')) {
    const place = document.getElementById(button.dataset.shareLocation);
    const title = 'Faith Assembly International · ' + place.querySelector('h3').textContent;
    const url = new URL('/visit/' + place.id + '.html', canonical()).href;
    const status = button.nextElementSibling;
    button.parentElement.hidden = false;
    button.addEventListener('click', async () => {
      status.textContent = '';
      try {
        if (navigator.share) {
          await navigator.share({ title, url });
        } else {
          await navigator.clipboard.writeText(url);
          status.textContent = S.locationCopied;
        }
      } catch (error) {
        if (error.name !== 'AbortError') status.textContent = S.locationManual;
      }
    });
  }
}

// ---------------------------------------------------------- the enquiry form
const enquiry = one('[data-visit-enquiry]');
if (enquiry) {
  enquiry.hidden = false;
  const field = name => enquiry.elements.namedItem(name);
  const params = new URLSearchParams(window.location.search);
  const askedLocation = params.get('location');
  const askedTopic = params.get('topic');
  if (askedLocation && Object.hasOwn(S.enquiryLocations, askedLocation)) field('location').value = askedLocation;
  if (askedTopic && Object.hasOwn(S.enquiryTopics, askedTopic)) field('topic').value = askedTopic;

  for (const link of all('[data-enquire-location]')) {
    link.addEventListener('click', () => { field('location').value = link.dataset.enquireLocation; });
  }
  // The tabs themselves are in /location-tabs.js; here they only keep the
  // enquiry form pointed at whichever location the reader is looking at.
  const locationTabs = one('[data-location-tabs]');
  if (locationTabs) {
    locationTabs.addEventListener('locationchange', event => { field('location').value = event.detail.key; });
    for (const link of all('[data-enquire-location]')) {
      link.addEventListener('click', () => locationTabs.selectLocation?.(link.dataset.enquireLocation));
    }
  }

  enquiry.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(enquiry);
    const topic = data.get('topic');
    const where = data.get('location');
    const subject = (S.enquiryTopics[topic] || topic) + ' · ' + (S.enquiryLocations[where] || where);
    const question = S.enquiryQuestions[topic] || S.enquiryQuestions['planning-a-visit'];
    const draft = S.enquiryGreeting + '\n\n' + question + '\n\n' + S.enquiryThanks;
    window.location.href = 'mailto:' + CARE + '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(draft);
  });
}

const copyEmail = one('[data-copy-email]');
if (copyEmail && navigator.clipboard?.writeText) {
  copyEmail.hidden = false;
  copyEmail.addEventListener('click', async () => {
    const notice = one('[data-email-status]');
    notice.textContent = '';
    try {
      const email = copyEmail.parentElement.querySelector('a[href^="mailto:"]').getAttribute('href').slice('mailto:'.length);
      await navigator.clipboard.writeText(email);
      notice.textContent = S.emailCopied;
    } catch {
      notice.textContent = S.emailManual;
    }
  });
}

const copySermon = one('[data-copy-sermon]');
if (copySermon && navigator.clipboard?.writeText) {
  copySermon.hidden = false;
  copySermon.addEventListener('click', async () => {
    const feedback = one('[data-sermon-feedback]');
    try {
      await navigator.clipboard.writeText(new URL('#featured-sermon', canonical()).href);
      feedback.textContent = S.sermonCopied;
    } catch {
      feedback.textContent = S.sermonManual;
    }
  });
}

// ------------------------------------------------------ preferred maps app
const mapPreference = one('[data-map-preference]');
if (mapPreference) {
  const preferredRoutes = all('#visit .details').map(card => {
    const links = [...card.querySelectorAll('.map-button, .secondary-map')];
    const routes = links.map(link => ({
      href: link.href, text: link.textContent,
      name: link.getAttribute('aria-label'), host: new URL(link.href).hostname,
    }));
    return { links, routes };
  });
  const mapHosts = { google: 'www.google.com', waze: 'www.waze.com', apple: 'maps.apple.com' };
  const applyMapPreference = value => {
    for (const { links, routes } of preferredRoutes) {
      const selected = Object.hasOwn(mapHosts, value) ? routes.findIndex(route => route.host === mapHosts[value]) : -1;
      const ordered = routes.slice();
      if (selected > 0) [ordered[0], ordered[selected]] = [ordered[selected], ordered[0]];
      links.forEach((link, index) => {
        link.href = ordered[index].href;
        link.textContent = ordered[index].text;
        if (ordered[index].name) link.setAttribute('aria-label', ordered[index].name);
      });
    }
  };
  try {
    const previous = localStorage.getItem('faith-assembly-map');
    if (Object.hasOwn(mapHosts, previous)) mapPreference.value = previous;
  } catch {}
  applyMapPreference(mapPreference.value);
  mapPreference.parentElement.hidden = false;
  mapPreference.addEventListener('change', () => {
    applyMapPreference(mapPreference.value);
    try { localStorage.setItem('faith-assembly-map', mapPreference.value); } catch {}
  });
}

// ------------------------------------------- the band under the hero follows
// the church's Facebook page, through the worker in worker/ that watches it.
// The words the band ships with are already right, so this only moves them on
// when the page moves on. Switch it on by adding the worker's address to the
// page's html element:  <html lang="en" data-campaign-endpoint="https://api.assemblyof.faith/campaign">
// With no address there, nothing is fetched and nothing can go wrong.
const campaignBand = one('[data-campaign]');
const campaignEndpoint = document.documentElement.dataset.campaignEndpoint;
if (campaignBand && campaignEndpoint) {
  (async () => {
    let data;
    try {
      const res = await fetch(campaignEndpoint, { signal: AbortSignal.timeout(6000) });
      if (!res.ok) return;
      data = await res.json();
    } catch {
      return;                       // the committed wording stands
    }
    if (!data || typeof data.text !== 'string') return;
    const text = data.text.trim();
    // A caption long enough to wreck the band is left on Facebook. Better the
    // month-old line that fits than a wall of words across the top of the page.
    if (!text || text.length > 300) return;

    const textEl = campaignBand.querySelector('[data-campaign-text]');
    if (text !== textEl.textContent.trim()) {
      textEl.textContent = text;
      // The line under the quotation on the Spanish page translates the words
      // this page was built with. Once the quotation moves on it is about
      // something else, so it goes rather than say the wrong thing.
      campaignBand.querySelector('.campaign-gloss')?.remove();
    }

    const byEl = campaignBand.querySelector('[data-campaign-by]');
    if (byEl && data.by) byEl.textContent = data.by;

    const timeEl = campaignBand.querySelector('[data-campaign-date]');
    const when = data.date ? new Date(data.date) : null;
    if (timeEl && when && !isNaN(when)) {
      timeEl.dateTime = when.toISOString().slice(0, 10);
      timeEl.textContent = new Intl.DateTimeFormat(document.documentElement.lang || 'en',
        { day: 'numeric', month: 'long', year: 'numeric' }).format(when);
    }

    // The button goes to Facebook or it does not move. Whatever reaches this
    // page from somewhere else does not get to choose where a visitor lands.
    const linkEl = campaignBand.querySelector('[data-campaign-link]');
    if (linkEl && /^https:\/\/(www\.)?facebook\.com\//.test(data.link || '')) linkEl.href = data.link;
  })();
}

// ----------------------------------------------------------- share the site
const shareSite = document.getElementById('share-site');
if (shareSite && (navigator.share || navigator.clipboard?.writeText)) {
  const feedback = document.getElementById('share-status');
  const url = canonical();
  shareSite.parentElement.hidden = false;
  if (!navigator.share) shareSite.textContent = S.copyWebsite;
  shareSite.addEventListener('click', async () => {
    feedback.textContent = '';
    if (navigator.share) {
      try {
        await navigator.share({ title: S.siteTitle, url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      feedback.textContent = S.siteCopied;
    } catch {
      feedback.textContent = S.siteManual;
    }
  });
}

// ------------------------------------------------------- the bar at the foot
const serviceBar = one('[data-service-bar]');
if (serviceBar && hasSchedule() && 'IntersectionObserver' in window) {
  const when = serviceBar.querySelector('[data-service-bar-when]');
  const refreshServiceBar = () => {
    const { date, duration, current } = findNextRegularService(true);
    const end = new Date(date.getTime() + duration * 60000);
    when.textContent = current
      ? S.serviceBarNow(serviceTime.format(end))
      : S.serviceBarNext(serviceDay.format(date), serviceTime.format(date));
  };
  refreshServiceBar();
  window.setInterval(() => { if (document.visibilityState === 'visible') refreshServiceBar(); }, 60000);
  serviceBar.hidden = false;
  const hero = one('.hero');
  const footer = one('footer');
  let pastHero = false, atFooter = false;
  const sync = () => serviceBar.toggleAttribute('data-visible', pastHero && !atFooter);
  new IntersectionObserver(([entry]) => { pastHero = !entry.isIntersecting; sync(); }, { threshold: 0 }).observe(hero);
  new IntersectionObserver(([entry]) => { atFooter = entry.isIntersecting; sync(); }, { threshold: 0 }).observe(footer);
}

// ----------------------------------------------------------------- the header
const siteHeader = one('.site-header');
if (siteHeader && 'IntersectionObserver' in window) {
  const sentinel = document.createElement('div');
  sentinel.className = 'header-sentinel';
  sentinel.setAttribute('aria-hidden', 'true');
  siteHeader.before(sentinel);
  new IntersectionObserver(([entry]) => {
    siteHeader.toggleAttribute('data-stuck', !entry.isIntersecting);
  }, { threshold: 0 }).observe(sentinel);
}
if (siteHeader) {
  const measureHeader = () => {
    document.documentElement.style.setProperty('--header-h', siteHeader.offsetHeight + 'px');
  };
  measureHeader();
  if ('ResizeObserver' in window) new ResizeObserver(measureHeader).observe(siteHeader);
  else window.addEventListener('resize', measureHeader);
}
const navToggle = one('[data-nav-toggle]');
if (navToggle) {
  const header = navToggle.closest('.site-header');
  navToggle.hidden = false;
  const setNav = open => {
    header.toggleAttribute('data-nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  };
  navToggle.addEventListener('click', () => setNav(navToggle.getAttribute('aria-expanded') !== 'true'));
  header.querySelector('nav').addEventListener('click', event => { if (event.target.closest('a')) setNav(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && header.hasAttribute('data-nav-open')) { setNav(false); navToggle.focus(); }
  });
  matchMedia('(min-width: 43.01rem)').addEventListener('change', () => setNav(false));
}

// -------------------------------------------------- things arriving on scroll
if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window) {
  const show = node => { node.setAttribute('data-shown', ''); };
  const candidates = all('.step, .life-card, .story-card, .message, .milestones li, .values li, .details');
  // Only ever hide what is already below the fold, so nothing on screen can flash empty.
  const hidden = candidates.filter(node => node.getBoundingClientRect().top > window.innerHeight * 0.9);
  for (const node of hidden) node.setAttribute('data-reveal', '');
  const watcher = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      show(entry.target);
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px 15% 0px', threshold: 0 });
  for (const node of hidden) watcher.observe(node);
  // Failsafes: never leave anything invisible because of timing or a missed callback.
  const sweep = () => {
    for (const node of hidden) {
      if (node.getBoundingClientRect().top < window.innerHeight * 1.15) show(node);
    }
  };
  addEventListener('scroll', sweep, { passive: true });
  addEventListener('load', sweep);
  setTimeout(() => { for (const node of hidden) show(node); watcher.disconnect(); }, 4000);
}

const toTop = one('[data-to-top]');
if (toTop) {
  toTop.hidden = false;
  const syncTop = () => toTop.toggleAttribute('data-visible', window.scrollY > window.innerHeight * 1.2);
  syncTop();
  addEventListener('scroll', syncTop, { passive: true });
  toTop.addEventListener('click', () => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    one('.site-header .brand').focus({ preventScroll: true });
  });
}

const spyLinks = all('.site-header nav a[href^="#"]');
if (spyLinks.length && 'IntersectionObserver' in window) {
  const sections = spyLinks
    .map(link => ({ link, section: one(link.getAttribute('href')) }))
    .filter(pair => pair.section);
  const seen = new Map();
  const spy = new IntersectionObserver(entries => {
    for (const entry of entries) seen.set(entry.target, entry.intersectionRatio);
    let best = null, bestRatio = 0;
    for (const { link, section } of sections) {
      const ratio = seen.get(section) || 0;
      if (ratio > bestRatio) { best = link; bestRatio = ratio; }
    }
    for (const { link } of sections) {
      if (link === best && bestRatio > 0.12) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  }, { threshold: [0, 0.12, 0.3, 0.6, 1] });
  for (const { section } of sections) spy.observe(section);
}

// ---------- bring someone: hand the invitation to the phone that will send it
{
  const words = one('[data-invite-words]');
  if (words) {
    const url = canonical();
    const message = words.textContent.trim();
    const full = message + ' ' + url;
    const status = one('[data-invite-status]');
    const say = text => {
      if (!status) return;
      status.textContent = text;
      setTimeout(() => { if (status.textContent === text) status.textContent = ''; }, 5000);
    };
    const whatsapp = one('[data-invite-whatsapp]');
    if (whatsapp) whatsapp.href = 'https://wa.me/?text=' + encodeURIComponent(full);
    const share = one('[data-invite-share]');
    if (share && navigator.share) {
      share.hidden = false;
      share.addEventListener('click', async () => {
        try { await navigator.share({ title: S.siteTitle, text: message, url }); }
        catch (err) { if (err && err.name !== 'AbortError') say(S.inviteShareFailed); }
      });
    }
    const copy = one('[data-invite-copy]');
    if (copy && navigator.clipboard) {
      copy.hidden = false;
      copy.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(full); say(S.inviteCopied); }
        catch { say(S.inviteCopyFailed); }
      });
    }
  }
}

// --------------- the island map and the location list point at each other
{
  const pins = all('[data-atlas-pin]');
  const links = all('[data-atlas-link]');
  if (pins.length) {
    const mark = (key, on) => {
      for (const pin of pins) pin.toggleAttribute('data-atlas-active', on && pin.dataset.atlasPin === key);
      for (const link of links) link.toggleAttribute('data-atlas-active', on && link.dataset.atlasLink === key);
    };
    for (const pin of pins) {
      const key = pin.dataset.atlasPin;
      const name = pin.querySelector('.atlas-label');
      pin.setAttribute('role', 'link');
      pin.setAttribute('tabindex', '0');
      pin.setAttribute('aria-label', S.atlasGo(name ? name.textContent : key));
      const go = () => { location.hash = '#' + key; };
      pin.addEventListener('click', go);
      pin.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); go(); }
      });
      pin.addEventListener('pointerenter', () => mark(key, true));
      pin.addEventListener('pointerleave', () => mark(key, false));
      pin.addEventListener('focus', () => mark(key, true));
      pin.addEventListener('blur', () => mark(key, false));
    }
    for (const link of links) {
      const key = link.dataset.atlasLink;
      link.addEventListener('pointerenter', () => mark(key, true));
      link.addEventListener('pointerleave', () => mark(key, false));
      link.addEventListener('focus', () => mark(key, true));
      link.addEventListener('blur', () => mark(key, false));
    }
  }
}

// --------------------------------- let the hero move slowly through the room
{
  const stack = one('[data-hero-photos]');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (stack && !calm.matches) {
    const frames = [...stack.querySelectorAll('.hero-photo')];
    if (frames.length > 1) {
      let index = 0, timer = 0, visible = true, onScreen = true;
      const step = () => {
        frames[index].removeAttribute('data-hero-on');
        index = (index + 1) % frames.length;
        frames[index].setAttribute('data-hero-on', '');
      };
      const stop = () => { if (timer) { clearInterval(timer); timer = 0; } };
      const tick = () => {
        stop();
        if (visible && onScreen) timer = setInterval(step, 7000);
      };
      document.addEventListener('visibilitychange', () => { visible = !document.hidden; tick(); });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
          onScreen = entries.some(entry => entry.isIntersecting);
          tick();
        }, { threshold: 0.05 }).observe(stack);
      }
      calm.addEventListener('change', event => {
        if (event.matches) { stop(); for (const f of frames) f.removeAttribute('data-hero-on'); frames[0].setAttribute('data-hero-on', ''); }
        else tick();
      });
      // Reveal the later frames only once the page is quiet, so their
      // bytes are not spent competing with the first paint.
      const begin = () => { for (const frame of frames) frame.hidden = false; tick(); };
      if ('requestIdleCallback' in window) requestIdleCallback(begin, { timeout: 4000 });
      else setTimeout(begin, 2500);
    }
  }
}

// ------------- ask for prayer: the words go to the sender's own email app
{
  const prayer = one('[data-prayer-form]');
  if (prayer) {
    prayer.hidden = false;
    const field = prayer.querySelector('[name="request"]');
    const counter = prayer.querySelector('[data-prayer-count]');
    const escape = prayer.querySelector('[data-prayer-escape]');
    const limit = Number(field.getAttribute('maxlength'));
    if (counter) {
      counter.hidden = false;
      const count = () => {
        const left = limit - field.value.length;
        counter.textContent = left > 150 ? S.prayerRoom(limit) : S.prayerLeft(left);
        counter.classList.toggle('prayer-count-low', left <= 150);
      };
      field.addEventListener('input', count);
      count();
    }
    prayer.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(prayer);
      const request = (data.get('request') || '').toString().trim();
      if (!request) return;
      if (escape) escape.hidden = false;
      const name = (data.get('name') || '').toString().trim();
      const confidential = data.get('private') === 'yes';
      const subject = confidential ? S.prayerSubjectPrivate : S.prayerSubject;
      const lines = [S.prayerOpening, '', request, ''];
      if (confidential) lines.push(S.prayerPrivateLine, '');
      lines.push(name ? S.prayerThanksNamed(name) : S.prayerThanks);
      window.location.href = 'mailto:' + CARE + '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }
}
})();
