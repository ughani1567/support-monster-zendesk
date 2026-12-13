// Small HTML helpers shared by the page files.
const section = (id, title, intro, body, cls = '') => `
  <section class="wrap sec${cls ? ' ' + cls : ''}" aria-labelledby="${id}">
    <h2 id="${id}">${title}</h2>${intro ? `\n    <p class="intro">${intro}</p>` : ''}
${body}
  </section>
`;

const definition = (id, title, text) => `
  <section class="wrap sec narrow" aria-labelledby="${id}">
    <h2 id="${id}">${title}</h2>
    <p class="answer">${text}</p>
  </section>
`;

const steps = (items) => `    <ol class="flow flow-${items.length}">
${items.map(([h, p]) => `      <li><h3>${h}</h3><p>${p}</p></li>`).join('\n')}
    </ol>`;

// cols[0] labels the rows. Set us = column number to highlight Support.Monster's column.
const table = (labelledby, cols, rows, us = 0) => `    <div class="tcard">
    <table class="stack${us ? ' cmp' : ''}" role="table" aria-labelledby="${labelledby}">
      <thead role="rowgroup"><tr role="row">${cols.map((c, i) => `<th role="columnheader" scope="col"${us && i === us ? ' class="us"' : ''}>${c}</th>`).join('')}</tr></thead>
      <tbody role="rowgroup">
${rows.map((r) => `        <tr role="row"><th role="rowheader" scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td role="cell"${us && i + 1 === us ? ' class="us"' : ''} data-l="${cols[i + 1]}">${c}</td>`).join('')}</tr>`).join('\n')}
      </tbody>
    </table>
    </div>`;

const fit = (a, b) => `    <div class="fit">
      <div class="fit-us"><h3>${a[0]}</h3><ul>${a[1].map((x) => `<li>${x}</li>`).join('')}</ul></div>
      <div><h3>${b[0]}</h3><ul>${b[1].map((x) => `<li>${x}</li>`).join('')}</ul></div>
    </div>`;

const groups = (list) => `    <div class="groups">
${list.map(([t, rows], i) => `      <section aria-labelledby="g${i}"><h3 id="g${i}">${t}</h3><dl>${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>`).join('\n')}
    </div>`;

const links = (items) => `    <ul class="alts alts-${items.length}">
${items.map(([u, t, d]) => `      <li><a href="{{${u}}}"><strong>${t}</strong><span>${d}</span></a></li>`).join('\n')}
    </ul>`;

const note = (html) => `    <p class="note">${html}</p>`;

// Illustrative conversation next to the hero
const demo = ({ who = 'Customer on WhatsApp', text, reply, result, title, rows }) => `<figure class="demo">
        <div class="chat"><p class="who">${who}</p><div class="bubble"><span>${text}</span></div>${reply ? `<p class="who who-ai">AI agent</p><div class="bubble bubble-ai"><span>${reply}</span></div>` : ''}</div>
        <div class="ticket"><p class="who">${result}</p><p class="t-title">${title}</p><dl>${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div>
        <figcaption>Example conversation, for illustration.</figcaption>
      </figure>`;

module.exports = { section, definition, steps, table, fit, groups, links, note, demo };
