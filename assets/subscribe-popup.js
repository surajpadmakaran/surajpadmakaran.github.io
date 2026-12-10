/* Simply Explained — subscribe popup (added Dec 10, 2026 at Suraj's direction).
   Exit-intent on desktop; time/scroll fallback on touch devices.
   Shows at most once per 30 days per browser (localStorage), once per session.
   Test hook: append ?sxpopup=1 to any page URL to preview immediately. */
(function () {
  var KEY = "sx_popup_seen_v1", DAYS = 30;
  var test = /[?&]sxpopup=1/.test(location.search);
  try {
    if (!test && sessionStorage.getItem(KEY)) return;
    var seen = +localStorage.getItem(KEY) || 0;
    if (!test && seen && (Date.now() - seen) < DAYS * 864e5) return;
  } catch (e) {}
  if (location.hash === "#subscribe") return;

  var css = ""
  + ".sxp-back{position:fixed;inset:0;background:rgba(10,17,25,.62);backdrop-filter:blur(3px);z-index:9998;opacity:0;transition:opacity .25s ease}"
  + ".sxp-back.show{opacity:1}"
  + ".sxp-card{position:fixed;left:50%;top:50%;transform:translate(-50%,-46%);width:min(92vw,430px);background:#16232f;border:1.5px solid #d97706;border-radius:18px;z-index:9999;padding:38px 34px 26px;text-align:center;color:#f6f8fa;box-shadow:0 24px 60px rgba(0,0,0,.45);opacity:0;transition:opacity .25s ease,transform .25s ease;font-family:'Atkinson Hyperlegible',Helvetica,Arial,sans-serif}"
  + ".sxp-card.show{opacity:1;transform:translate(-50%,-50%)}"
  + ".sxp-x{position:absolute;top:10px;right:14px;background:none;border:0;color:#b9c8d6;font-size:24px;line-height:1;cursor:pointer;padding:6px}"
  + ".sxp-x:hover{color:#fff}"
  + ".sxp-ico{margin:0 auto 14px;width:52px;height:52px}"
  + ".sxp-h{font-family:'Newsreader',Georgia,serif;font-size:31px;line-height:1.18;font-weight:600;margin:0 0 10px}"
  + ".sxp-sub{font-size:16px;line-height:1.55;color:#cfdce8;margin:0 0 20px}"
  + ".sxp-form{text-align:left}"
  + ".sxp-form label{display:block;font-size:13.5px;color:#b9c8d6;margin:0 0 5px}"
  + ".sxp-form input[type=email],.sxp-form select{width:100%;box-sizing:border-box;padding:12px 13px;margin:0 0 13px;border-radius:8px;border:1px solid #3c5269;background:#0f1a26;color:#f6f8fa;font-size:16px;font-family:inherit}"
  + ".sxp-cta{width:100%;box-sizing:border-box;background:#d97706;color:#fff;border:0;border-radius:999px;padding:15px 20px;font-size:17px;font-weight:700;cursor:pointer;font-family:inherit;box-shadow:0 6px 22px rgba(217,119,6,.35)}"
  + ".sxp-cta:hover{background:#b45309}"
  + ".sxp-no{display:inline-block;margin-top:15px;color:#b9c8d6;font-size:14.5px;text-decoration:underline;cursor:pointer;background:none;border:0;font-family:inherit}"
  + ".sxp-fine{font-size:12.5px;color:#8fa5ba;margin:13px 0 0}";
  var style = document.createElement("style"); style.textContent = css;

  var back = document.createElement("div"); back.className = "sxp-back"; back.setAttribute("aria-hidden","true");
  var card = document.createElement("div"); card.className = "sxp-card";
  card.setAttribute("role","dialog"); card.setAttribute("aria-modal","true"); card.setAttribute("aria-labelledby","sxp-h");
  card.innerHTML = ""
  + '<button class="sxp-x" type="button" aria-label="Close">&times;</button>'
  + '<svg class="sxp-ico" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="10" y="8" width="44" height="48" rx="5" fill="#d97706"/><rect x="17" y="15" width="30" height="4.5" rx="2.25" fill="#16232f"/><rect x="17" y="24" width="30" height="4.5" rx="2.25" fill="#16232f" opacity=".65"/><rect x="17" y="33" width="20" height="4.5" rx="2.25" fill="#16232f" opacity=".4"/><path d="M32 56v-9" stroke="#16232f" stroke-width="4" stroke-linecap="round"/></svg>'
  + '<h2 class="sxp-h" id="sxp-h">A little something before you go</h2>'
  + '<p class="sxp-sub">Join <b>The Saturday Letter</b> and pick a free <b>Online Safety 101</b> guide &mdash; for seniors, parents, teens, or everyone.</p>'
  + '<form class="sxp-form embeddable-buttondown-form" action="https://buttondown.com/api/emails/embed-subscribe/surajpadmakaran" method="post" target="popupwindow" onsubmit="window.open(\'https://buttondown.com/surajpadmakaran\',\'popupwindow\')">'
  + '<input type="hidden" name="embed" value="1" />'
  + '<label for="sxp-email">Enter your email</label>'
  + '<input type="email" name="email" id="sxp-email" required />'
  + '<label for="sxp-guide">Pick your free guide</label>'
  + '<select name="metadata__guide_choice" id="sxp-guide" required>'
  + '<option value="" disabled selected>Choose your free guide&hellip;</option>'
  + '<option value="Senior Online Safety 101">Senior Online Safety 101</option>'
  + '<option value="Parent Online Safety 101">Parent Online Safety 101</option>'
  + '<option value="Teen Online Safety 101">Teen Online Safety 101</option>'
  + '<option value="Online Safety 101">Online Safety 101</option>'
  + '</select>'
  + '<button class="sxp-cta" type="submit">Send me my free guide &rarr;</button>'
  + '<p class="sxp-fine">Free. No ads. Unsubscribe in one click.</p>'
  + '</form>'
  + '<button class="sxp-no" type="button">No thanks</button>';

  var shown = false;
  function mark() { try { localStorage.setItem(KEY, String(Date.now())); sessionStorage.setItem(KEY, "1"); } catch (e) {} }
  function close() {
    card.classList.remove("show"); back.classList.remove("show");
    setTimeout(function () { card.remove(); back.remove(); }, 280);
    document.removeEventListener("keydown", onKey);
  }
  function onKey(e) { if (e.key === "Escape") close(); }
  function show() {
    if (shown) return; shown = true; mark();
    document.head.appendChild(style);
    document.body.appendChild(back); document.body.appendChild(card);
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      card.classList.add("show"); back.classList.add("show");
    }); });
    card.querySelector(".sxp-x").addEventListener("click", close);
    card.querySelector(".sxp-no").addEventListener("click", close);
    back.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    card.querySelector("form").addEventListener("submit", function () { setTimeout(close, 600); });
  }

  if (test) { show(); return; }
  var start = Date.now();
  document.addEventListener("mouseout", function (e) {
    if (!e.relatedTarget && e.clientY <= 8) show();
  });
  function fallback() {
    var depth = (window.scrollY + window.innerHeight) / Math.max(1, document.documentElement.scrollHeight);
    if (Date.now() - start > 20000 && depth > 0.65) show();
    else if (Date.now() - start > 50000) show();
  }
  window.addEventListener("scroll", fallback, { passive: true });
  setTimeout(fallback, 51000);
})();
