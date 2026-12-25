(() => {
  const S = window.SITE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const waUrl = text => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`;

  // Contact details from config
  $$("[data-phone]").forEach(el => (el.textContent = S.phone));
  $$("[data-tel]").forEach(el => (el.href = "tel:" + S.phoneIntl));
  $$("[data-address]").forEach(el => (el.textContent = S.address));
  $$("[data-rating-date]").forEach(el => (el.textContent = S.ratingDate));
  $$("[data-wa]").forEach(el => { el.href = waUrl(`Hi ${S.short}, I'd like to book.`); el.target = "_blank"; el.rel = "noopener"; });
  $("#reviews-link").href = S.reviewsUrl;
  $("#directions").href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(S.address);

  // South African time
  const sa = (d = new Date()) => {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-ZA", { weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Africa/Johannesburg" })
      .formatToParts(d).map(x => [x.type, x.value]));
    return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), time: `${p.hour.padStart(2, "0")}:${p.minute}` };
  };

  // Open now + hours table
  function status() {
    const { day, time } = sa(), [, open, close] = S.hours[day];
    const isOpen = open && time >= open && time < close;
    $("#open-now").classList.toggle("is-open", !!isOpen);
    let msg;
    if (isOpen) msg = `Open now · until ${close}`;
    else {
      let i = 0, d = day;
      if (open && time < open) msg = `Closed now · opens today at ${open}`;
      else {
        do { d = (d + 1) % 7; i++; } while (!S.hours[d][1] && i < 7);
        msg = `Closed now · opens ${i === 1 ? "tomorrow" : S.hours[d][0]} at ${S.hours[d][1]}`;
      }
    }
    $("#open-text").textContent = msg + (S.concept ? " (sample hours)" : "");
    $("#hours-rows").innerHTML = [1, 2, 3, 4, 5, 6, 0].map(i => {
      const [n, o, c] = S.hours[i];
      return `<tr${i === day ? ' class="today"' : ""}><th scope="row">${n}${i === day ? " <small>today</small>" : ""}</th><td>${o ? `${o} – ${c}` : "Closed"}</td></tr>`;
    }).join("");
  }
  status(); setInterval(status, 60000);

  // Services menu with tabs
  const tabs = $("#tabs"), list = $("#menu-list");
  tabs.innerHTML = S.menu.map((g, i) =>
    `<button role="tab" id="t-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}">${g.cat}</button>`).join("");
  function showCat(i) {
    $$("[role=tab]", tabs).forEach(b => { const on = +b.dataset.i === i; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
    list.setAttribute("aria-labelledby", "t-" + i);
    list.innerHTML = `<ul>${S.menu[i].items.map(([n, p, t]) => `
      <li><div><b>${n}</b><span>${t}</span></div><strong>${p}</strong>
      <a class="book-this" href="#book" data-service="${n}" aria-label="Book ${n}">Book</a></li>`).join("")}</ul>`;
  }
  tabs.addEventListener("click", e => { const b = e.target.closest("[role=tab]"); if (b) showCat(+b.dataset.i); });
  tabs.addEventListener("keydown", e => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const n = S.menu.length, cur = +document.activeElement.dataset.i;
    const next = (cur + (e.key === "ArrowRight" ? 1 : -1) + n) % n;
    $(`#t-${next}`).focus(); showCat(next); e.preventDefault();
  });
  list.addEventListener("click", e => { const a = e.target.closest("[data-service]"); if (a) { svc.value = a.dataset.service; } });
  showCat(0);

  // Booking form
  const svc = $("#b-service"), day = $("#b-day"), time = $("#b-time");
  svc.innerHTML = `<option value="">Choose a service…</option>` +
    S.menu.map(g => `<optgroup label="${g.cat}">${g.items.map(([n]) => `<option>${n}</option>`).join("")}</optgroup>`).join("") +
    `<option>Something else (I'll explain)</option>`;
  const iso = d => d.toLocaleDateString("en-CA", { timeZone: "Africa/Johannesburg" });
  day.min = iso(new Date());
  day.max = iso(new Date(Date.now() + 60 * 864e5));
  function fillTimes() {
    const d = day.value ? new Date(day.value + "T12:00:00") : null;
    const h = d ? S.hours[d.getDay()] : null;
    if (d && !h[1]) { time.innerHTML = `<option value="">Closed that day</option>`; return; }
    const [o, c] = h ? [h[1], h[2]] : ["08:00", "17:00"];
    const slots = [];
    for (let m = +o.slice(0, 2) * 60 + +o.slice(3); m <= +c.slice(0, 2) * 60 + +c.slice(3) - 60; m += 30)
      slots.push(`${String(m / 60 | 0).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
    const today = day.value === iso(new Date()) ? sa().time : "";
    time.innerHTML = `<option value="">Pick a time…</option>` + slots.filter(s => s > today).map(s => `<option>${s}</option>`).join("");
    if (time.options.length === 1) time.innerHTML = `<option value="">No times left that day</option>`;
  }
  day.addEventListener("change", fillTimes); fillTimes();

  $("#booking").addEventListener("submit", e => {
    e.preventDefault();
    const m = $("#b-msg"), ok = $("#b-ok");
    let bad = null;
    [svc, day, time, $("#b-name"), ok].forEach(el => {
      const good = el.type === "checkbox" ? el.checked : el.value.trim().length > 1;
      el.setAttribute("aria-invalid", !good); if (!good && !bad) bad = el;
    });
    if (bad) { bad.focus(); m.className = "hint err"; m.textContent = "Please fill in the highlighted field."; return; }
    const nice = new Date(day.value + "T12:00:00").toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long" });
    const note = $("#b-note").value.trim();
    const text = `Hi ${S.short}, I'd like to book (from your website).\nService: ${svc.value}\nWhen: ${nice} at ${time.value}\nName: ${$("#b-name").value.trim()}${note ? "\nNote: " + note : ""}\nPlease confirm if that time works.`;
    const url = waUrl(text), w = window.open(url, "_blank"); if (w) w.opener = null;
    m.className = "hint ok";
    m.innerHTML = w ? `WhatsApp opened. Press send to book. <a href="${url}" target="_blank" rel="noopener">Open again</a>`
                    : `<a href="${url}" target="_blank" rel="noopener">Tap here to open WhatsApp</a> and press send.`;
  });

  // Gallery placeholders
  $("#gallery").innerHTML = ["Skin fade", "Taper", "Beard line-up", "Kids' cut", "Hair design", "Chiskop"]
    .map((t, i) => `<figure class="ph ph-${i % 3}"><span aria-hidden="true">${t[0]}</span><figcaption>${t}<small>photo to come</small></figcaption></figure>`).join("");

  // Map loads only on request
  $("#map-load").addEventListener("click", () => {
    const m = $("#map"); m.classList.add("loaded");
    m.innerHTML = `<iframe title="Map to King Cutter" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" src="https://www.google.com/maps?q=${encodeURIComponent(S.address)}&output=embed"></iframe>`;
  });
})();
