// The next regular service, worked out in Trinidad time, for the pages that
// show a schedule but not the homepage's full clock.
(() => {
  const list = document.querySelector('.guide-schedule');
  const slot = document.querySelector('[data-next-service]');
  if (!list || !slot) return;

  const rows = [...list.querySelectorAll('[data-weekday]')].map(row => {
    const [[hour, minute], [endHour, endMinute]] =
      [...row.querySelectorAll('time')].map(item => item.dateTime.split(':').map(Number));
    return {
      weekday: Number(row.dataset.weekday), hour, minute,
      duration: (endHour - hour) * 60 + endMinute - minute,
    };
  });
  if (!rows.length) return;

  // A Date whose UTC fields hold Trinidad's civil time, so the arithmetic
  // below never has to care about the reader's own timezone.
  const trinidadClock = () => {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Port_of_Spain', year: 'numeric', month: 'numeric',
      day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
    }).formatToParts(new Date());
    const civil = Object.fromEntries(parts.map(({ type, value }) => [type, Number(value)]));
    return new Date(Date.UTC(civil.year, civil.month - 1, civil.day, civil.hour, civil.minute));
  };

  const locale = document.documentElement.lang || 'en';
  const spanish = locale.startsWith('es');
  const dayOf = new Intl.DateTimeFormat(locale, { weekday: 'long', month: 'short', day: 'numeric', timeZone: 'UTC' });
  const timeOf = new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'UTC' });
  const words = spanish
    ? { now: 'Estamos en el culto ahora, hasta las ', next: 'Próximo culto: ', at: ', a las ' }
    : { now: 'In service now, until ', next: 'Next service: ', at: ' at ' };

  const show = () => {
    const clock = trinidadClock();
    const next = rows.map(row => {
      const date = new Date(clock);
      date.setUTCDate(date.getUTCDate() + (row.weekday - date.getUTCDay() + 7) % 7);
      date.setUTCHours(row.hour, row.minute, 0, 0);
      const ends = date.getTime() + row.duration * 60000;
      const current = date <= clock && clock.getTime() < ends;
      if (date < clock && !current) date.setUTCDate(date.getUTCDate() + 7);
      return { date, current, ends: new Date(date.getTime() + row.duration * 60000) };
    }).sort((a, b) => a.date - b.date)[0];

    slot.textContent = next.current
      ? words.now + timeOf.format(next.ends)
      : words.next + dayOf.format(next.date) + words.at + timeOf.format(next.date);
    slot.hidden = false;
  };

  show();
  const again = () => { if (document.visibilityState === 'visible') show(); };
  setInterval(again, 60000);
  document.addEventListener('visibilitychange', again);
  window.addEventListener('pageshow', show);
})();
