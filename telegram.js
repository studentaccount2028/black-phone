'use strict';
/* Carries messages between this phone and a Telegram bot. The bot's code stays in this browser (localStorage) and goes only to api.telegram.org.
   Nobody can write to the phone until the owner says yes: a new person waits in people[id].ok===null. */
class Telegram {
  constructor(on) { this.on = on; this.run = 0; this.load(); }
  load() { let s = null; try { s = JSON.parse(localStorage.getItem('bp.tg')); } catch {} this.s = Object.assign({ token: '', bot: null, offset: 0, people: {} }, s); }
  save() { try { localStorage.setItem('bp.tg', JSON.stringify(this.s)); } catch { this.on.state('This browser will not save anything'); } }
  get ready() { return !!(this.s.token && this.s.bot); }
  async call(method, data = {}, ms = 20000, token = this.s.token, stop) {
    const t = AbortSignal.timeout(ms), body = new URLSearchParams();
    for (const k in data) body.set(k, typeof data[k] === 'object' ? JSON.stringify(data[k]) : data[k]);
    let r; try { r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: 'POST', body, signal: stop ? AbortSignal.any([t, stop]) : t, referrerPolicy: 'no-referrer', cache: 'no-store' }); }
    catch (e) { throw { code: 0, text: stop && stop.aborted ? 'stopped' : 'No connection to Telegram' }; }
    let j = null; try { j = await r.json(); } catch {}
    if (j && j.ok) return j.result;
    const code = (j && j.error_code) || r.status;
    throw { code, wait: j && j.parameters && j.parameters.retry_after, text: code === 401 || code === 404 ? 'Telegram does not know that code' : code === 403 ? 'They have blocked the bot, or never pressed Start' : code === 409 ? 'The bot is also open somewhere else' : code === 429 ? 'Telegram asks to slow down' : (j && j.description) || 'Telegram did not answer properly' };
  }
  async connect(token) {
    token = token.trim(); if (!/^\d{5,}:[\w-]{30,}$/.test(token)) throw { text: 'That does not look like a bot code. It has numbers, a colon, then letters.' };
    const me = await this.call('getMe', {}, 20000, token); const same = this.s.bot && this.s.bot.id === me.id;
    this.s = { token, bot: { id: me.id, name: me.first_name, user: me.username }, offset: same ? this.s.offset : 0, people: same ? this.s.people : {} }; this.save(); this.start(); return this.s.bot;
  }
  forget() { this.stop(); this.s = { token: '', bot: null, offset: 0, people: {} }; try { localStorage.removeItem('bp.tg'); } catch {} }
  stop() { this.run++; if (this.ab) this.ab.abort(); this.on.state('Off'); }
  async start() {
    if (!this.ready) return; const me = ++this.run; if (this.ab) this.ab.abort(); const ab = this.ab = new AbortController(); let wait = 2;
    this.on.state('Connecting');
    while (me === this.run) {
      try {
        const u = await this.call('getUpdates', { offset: this.s.offset, timeout: 25, allowed_updates: ['message'] }, 40000, this.s.token, ab.signal);
        if (me !== this.run) return; wait = 2; this.on.state('Online');
        for (const x of u) { if (x.message) this.take(x.message); this.s.offset = x.update_id + 1; this.save(); }   // kept here first, only then let go at Telegram
      } catch (e) {
        if (me !== this.run) return; this.on.state(e.text); if (e.code === 401 || e.code === 404) return;
        await new Promise(r => setTimeout(r, 1000 * (e.wait || wait))); wait = Math.min(60, wait * 2);
      }
    }
  }
  take(m) {
    if (!m.chat || m.chat.type !== 'private') return; const id = String(m.chat.id), f = m.from || {}, name = [f.first_name, f.last_name].filter(Boolean).join(' ') || f.username || 'Someone';
    let p = this.s.people[id]; if (p && p.ok === false) return; if (!p) { if (Object.keys(this.s.people).length > 40) return; p = this.s.people[id] = { name, ok: null }; } else if (!p.own) p.name = name;
    const kind = m.photo ? 'a photo' : m.sticker ? 'a sticker' + (m.sticker.emoji ? ' ' + m.sticker.emoji : '') : m.voice ? 'a voice message' : m.video ? 'a video' : m.document ? 'a file' : m.location ? 'a location' : 'something this phone cannot show';
    let text = m.text != null ? m.text : `Sent ${kind}` + (m.caption ? `: ${m.caption}` : ''); if (text === '/start') text = 'Joined the chat';
    if (p.ok === null) { p.first = p.first || text.slice(0, 200); this.on.stranger(id, p); }
    this.on.message(id, { id: 't' + m.message_id, me: false, text: text.slice(0, 4096), at: m.date * 1000 });
  }
  answer(id, yes) { const p = this.s.people[id]; if (!p) return; p.ok = yes; delete p.first; this.save(); }
  rename(id, name) { const p = this.s.people[id]; if (p && name.trim()) { p.name = name.trim().slice(0, 40); p.own = true; this.save(); } }
  friends() { return Object.entries(this.s.people).filter(([, p]) => p.ok); }
  waiting() { return Object.entries(this.s.people).filter(([, p]) => p.ok === null); }
  async send(id, text) { for (let k = 0; ; k++) try { const m = await this.call('sendMessage', { chat_id: id, text }); return { id: 't' + m.message_id, at: m.date * 1000 }; } catch (e) { if (e.code === 429 && k < 2) { await new Promise(r => setTimeout(r, 1000 * Math.min(20, e.wait || 3))); continue; } throw e; } }
}
