// The job match
{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const stop = id => STOPS.find(s => s.id === id);

function line(hits) {
  $('line').innerHTML = STOPS.map(s => { const n = hits && hits[s.id];
    return `<li class="${s.end ? 'end' : hits ? (n ? 'hit' : 'off') : ''}"><b>${n || ''}</b><h3>${s.name}</h3><p class="when">${s.when}${n ? `, ${n} match${n > 1 ? 'es' : ''}` : ''}</p><p>${s.text}</p></li>`; }).join('');
}
function proof([id, what, path]) {
  const s = stop(id);
  if (!path) return `<i>${s.name}</i>: ${what}`;
  return `<a href="https://github.com/NGJIERU/${s.repo}/${path === 'commits' ? path : 'tree/HEAD/' + path}">${s.name}</a>: ${what}`;
}
function run() {
  const text = $('job').value, out = $('result');
  const found = SKILLS.map(([name, re, proofs, ask]) => ({name, proofs, ask, at:text.search(re)})).filter(s => s.at >= 0).sort((a, b) => a.at - b.at);
  const yes = found.filter(s => s.proofs.length), no = found.filter(s => !s.proofs.length);
  out.hidden = false;
  if (!found.length) {
    line(null);
    out.innerHTML = '<p class="sum">I couldn\'t find any skill names in that text.</p><p>Paste the requirements part of the job post, or try a sample.</p>';
    out.scrollIntoView({block:'center'}); out.focus({preventScroll:true}); return;
  }
  const hits = {}; yes.forEach(s => s.proofs.forEach(([id]) => hits[id] = (hits[id] || 0) + 1));
  line(hits);
  const years = text.match(/(\d{1,2})\s*(?:\+|-\s*\d+|to \d+)?\s*(?:years|yrs)/i), asks = yes.filter(s => s.ask).slice(0, 5).map(s => s.ask);
  out.innerHTML = `<p class="sum">I recognise ${found.length} skill${found.length > 1 ? 's' : ''} in your job. I have worked with ${yes.length === found.length ? (found.length > 1 ? 'all of them' : 'it') : yes.length || 'none of them'}.</p>
    <div class="cols"><div>${yes.length ? `<h3>What you asked for, and where I did it</h3><ul class="proof">${yes.map(s => `<li><b>${s.name}</b><span>${s.proofs.map(proof).join('<br>')}</span></li>`).join('')}</ul>` : ''}</div>
    <div>${no.length ? `<h3>What I'm missing</h3><ul class="gaps">${no.map(s => `<li>${s.name}</li>`).join('')}</ul><p>I can't show you work with ${no.length > 1 ? 'these' : 'this'} yet.</p>` : '<h3>Nothing missing</h3><p>I can point to something for every skill I recognised.</p>'}
    ${years ? `<p>You ask for ${esc(years[0])}. ${YEARS}</p>` : ''}
    ${asks.length ? `<h3 class="qh">Ask me these in the interview</h3><ol class="ask">${asks.map(a => `<li>${a}</li>`).join('')}</ol><button type="button" id="copy">Copy the questions</button>` : ''}</div></div>`;
  const copy = $('copy');
  if (copy) copy.onclick = async () => {
    try { await navigator.clipboard.writeText('Questions for Ng Jie Ru\n' + asks.map((a, i) => `${i + 1}. ${a}`).join('\n')); copy.textContent = 'Copied'; }
    catch { copy.textContent = 'Select the text to copy it'; }
  };
  $('exp').scrollIntoView(); out.focus({preventScroll:true});
}
line(null);
let draft = null;
try { draft = sessionStorage.getItem('job'); } catch {}
$('job').value = draft || SAMPLES[0];
$('job').addEventListener('input', () => { try { sessionStorage.setItem('job', $('job').value); } catch {} });
$('job').addEventListener('focus', () => { if (SAMPLES.includes($('job').value)) $('job').select(); });
document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { $('job').value = SAMPLES[b.dataset.s]; run(); });
$('form').addEventListener('submit', e => { e.preventDefault(); run(); });
}
