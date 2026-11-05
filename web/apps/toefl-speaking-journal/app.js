/* Speaking Journal: a daily one-minute recording diary with prompts. */
(function () {
  'use strict';
  const today = (topics, day) => topics[SK.daySeed('toefl-speaking-journal', day) % topics.length];
  const App = {
    about: 'Speaking every day, even for one minute, builds confidence faster than an hour once a week. Each day this journal gives you a prompt, records your answer, and keeps it with the date, so you can listen to how your English sounded a month ago. Recordings stay on this computer.',
    how: ['Open the journal once a day and read **Today**\'s prompt.', 'Record up to one minute. Speak naturally; mistakes are fine.', 'Listen to old entries in **Entries** to hear your progress.'],
    tabs: [
      { id: 'today', label: 'Today', render(el, ctx) {
        const d = SK.dayKey(), topic = today(ctx.data.speaking_topics, d);
        const days = SK.store.get('toefl-speaking-journal.days', []);
        el.appendChild(SK.card('Today, ' + d, SK.h('div', { class: 'sk-passage', text: topic }), SK.stats([['Day streak', SK.streak(days)], ['Entries', days.length]]),
          SK.recorder({ seconds: 60, onDone: (blob, s) => {
            SK.clips.save({ id: 'j-' + Date.now(), at: Date.now(), app: 'toefl-speaking-journal', day: d, q: topic, seconds: s, blob }).then(() => {
              const all = SK.store.get('toefl-speaking-journal.days', []); if (!all.includes(d)) all.push(d); SK.store.set('toefl-speaking-journal.days', all);
              SK.logPractice(s / 60, 'Speaking journal');
            }).catch((e) => SK.warn('The recording could not be saved: ' + e.message));
          } })));
      } },
      { id: 'entries', label: 'Entries', render(el) {
        const card = SK.card('Your entries', SK.h('p', { class: 'sk-muted sk-small', text: 'Loading…' }));
        el.appendChild(card);
        SK.clips.list().then((clips) => {
          const mine = clips.filter((c) => c.app === 'toefl-speaking-journal');
          SK.clear(card).appendChild(SK.h('h2', { text: 'Your entries' }));
          if (!mine.length) { card.appendChild(SK.h('p', { class: 'sk-muted', text: 'No entries yet.' })); return; }
          mine.forEach((c) => card.appendChild(SK.h('div', { style: { borderTop: '1px solid var(--line)', padding: '8px 0' } }, SK.h('p', {}, SK.h('strong', { text: c.day + ' ' }), c.q), SK.h('audio', { controls: true, src: URL.createObjectURL(c.blob), style: { width: '100%' } }),
            SK.confirmTwice(SK.btn('Delete', null, 'ghost small'), 'Delete', () => SK.clips.remove(c.id).then(() => SK.show('entries'))))));
        }).catch(() => SK.clear(card).appendChild(SK.note('Recordings are not available in this browser.', 'wrong')));
      } },
    ],
    today,
    checks: { 'the prompt is fixed for a day and changes across days': (data, assert) => {
      assert.equal(today(data.speaking_topics, '2026-11-05'), today(data.speaking_topics, '2026-11-05'));
      const week = SK.range(7).map((i) => today(data.speaking_topics, SK.addDays('2026-11-01', i)));
      assert.ok(new Set(week).size >= 4);
    } },
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = App; else SK.start(App);
})();
