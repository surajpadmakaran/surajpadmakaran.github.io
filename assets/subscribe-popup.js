/* Simply Explained — subscribe popup (added Dec 10, 2026 at Suraj's direction).
   Form endpoint moved to MailerLite Dec 16, 2026 (same swap as the page forms).
   Restyled to the Bento design and given a keener trigger Dec 13, 2026 (Suraj's direction);
   storage key bumped to v2 so the new popup gets one fresh showing per browser.
   Exit-intent on desktop; time/scroll fallback on touch devices.
   Shows at most once per 30 days per browser (localStorage), once per session.
   Test hook: append ?sxpopup=1 to any page URL to preview immediately. */
(function () {
  var KEY = "sx_popup_seen_v2", DAYS = 30;
  var test = /[?&]sxpopup=1/.test(location.search);
  try {
    if (!test && sessionStorage.getItem(KEY)) return;
    var seen = +localStorage.getItem(KEY) || 0;
    if (!test && seen && (Date.now() - seen) < DAYS * 864e5) return;
  } catch (e) {}
  if (location.hash === "#subscribe") return;

  var css = ""
  + ".sxp-back{position:fixed;inset:0;background:rgba(20,22,27,.45);backdrop-filter:blur(3px);z-index:9998;opacity:0;transition:opacity .25s ease}"
  + ".sxp-back.show{opacity:1}"
  + ".sxp-card{position:fixed;left:50%;top:50%;transform:translate(-50%,-46%);width:min(92vw,430px);background:#ffffff;border:1px solid #d9dee6;border-radius:26px;z-index:9999;padding:38px 34px 26px;text-align:center;color:#14161b;box-shadow:0 24px 60px rgba(20,22,27,.28);opacity:0;transition:opacity .25s ease,transform .25s ease;font-family:'Geist',Helvetica,Arial,sans-serif}"
  + ".sxp-card.show{opacity:1;transform:translate(-50%,-50%)}"
  + ".sxp-x{position:absolute;top:10px;right:14px;background:none;border:0;color:#5a606b;font-size:24px;line-height:1;cursor:pointer;padding:6px}"
  + ".sxp-x:hover{color:#14161b}"
  + ".sxp-ico{margin:0 auto 14px;width:52px;height:52px}"
  + ".sxp-h{font-family:'Instrument Serif',Georgia,serif;font-size:32px;line-height:1.18;font-weight:400;margin:0 0 10px}"
  + ".sxp-sub{font-size:16px;line-height:1.55;color:#5a606b;margin:0 0 20px}"
  + ".sxp-form{text-align:left}"
  + ".sxp-form label{display:block;font-size:13.5px;color:#5a606b;margin:0 0 5px}"
  + ".sxp-form input[type=email],.sxp-form select{width:100%;box-sizing:border-box;padding:12px 13px;margin:0 0 13px;border-radius:12px;border:1px solid #c9d1dc;background:#ffffff;color:#14161b;font-size:16px;font-family:inherit}"
  + ".sxp-cta{width:100%;box-sizing:border-box;background:#0d5c56;color:#fff;border:0;border-radius:999px;padding:15px 20px;font-size:17px;font-weight:700;cursor:pointer;font-family:inherit;box-shadow:0 6px 22px rgba(13,92,86,.30)}"
  + ".sxp-cta:hover{background:#0a4a45}"
  + ".sxp-no{display:inline-block;margin-top:15px;color:#5a606b;font-size:14.5px;text-decoration:underline;cursor:pointer;background:none;border:0;font-family:inherit}"
  + ".sxp-fine{font-size:12.5px;color:#5a606b;margin:13px 0 0}";
  var style = document.createElement("style"); style.textContent = css;

  var back = document.createElement("div"); back.className = "sxp-back"; back.setAttribute("aria-hidden","true");
  var card = document.createElement("div"); card.className = "sxp-card";
  card.setAttribute("role","dialog"); card.setAttribute("aria-modal","true"); card.setAttribute("aria-labelledby","sxp-h");
  card.innerHTML = ""
  + '<button class="sxp-x" type="button" aria-label="Close">&times;</button>'
  + '<svg class="sxp-ico" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="10" y="8" width="44" height="48" rx="5" fill="#0d5c56"/><rect x="17" y="15" width="30" height="4.5" rx="2.25" fill="#d4ece8"/><rect x="17" y="24" width="30" height="4.5" rx="2.25" fill="#d4ece8" opacity=".65"/><rect x="17" y="33" width="20" height="4.5" rx="2.25" fill="#d4ece8" opacity=".4"/><path d="M32 56v-9" stroke="#d4ece8" stroke-width="4" stroke-linecap="round"/></svg>'
  + '<h2 class="sxp-h" id="sxp-h">A little something before you go</h2>'
  + '<p class="sxp-sub">Join <b>The Saturday Letter</b> and pick a free <b>Online Safety 101</b> guide &mdash; for seniors, parents, teens, or everyone.</p>'
  + '<form class="sxp-form embeddable-subscribe-form ml-subscribe-form" action="https://assets.mailerlite.com/jsonp/2871942/forms/206995865167988405/subscribe" method="post">'
  + '<input type="hidden" name="ml-submit" value="1" />'
  + '<input type="hidden" name="anticsrf" value="true" />'
  + '<label for="sxp-email">Enter your email</label>'
  + '<input type="email" name="fields[email]" id="sxp-email" required />'
  + '<label for="sxp-guide">Pick your free guide</label>'
  + '<select name="fields[guide]" id="sxp-guide" required>'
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

  var shown = false, prior, closed = false;
  function focusable() {
    return Array.from(card.querySelectorAll('a[href], button:not(:disabled), input:not([type=hidden]), select')).filter(function(el){return !el.disabled;});
  }
  function mark() { try { localStorage.setItem(KEY, String(Date.now())); sessionStorage.setItem(KEY, "1"); } catch (e) {} }
  function close() {
    if (closed) return;
    closed = true;
    card.inert = true;
    if(prior && prior.isConnected) prior.focus({preventScroll:true});
    card.classList.remove("show"); back.classList.remove("show");
    setTimeout(function () { card.remove(); back.remove(); }, 280);
    document.removeEventListener("keydown", onKey);
  }
  function onKey(e) { if (e.key === "Escape") return close();
    if(e.key !== "Tab") return;
    var els=focusable(), first=els[0], last=els[els.length-1];
    if(!card.contains(document.activeElement) || (e.shiftKey && document.activeElement===first) || (!e.shiftKey && document.activeElement===last)){
      e.preventDefault(); (e.shiftKey?last:first).focus();
    } }
  function show() {
    if (shown || document.hidden || location.hash === "#subscribe" || document.activeElement?.closest("form") || document.querySelector("form[aria-busy=true], .se-success") || Array.from(document.querySelectorAll("video[data-video-id]")).some(function(v){return !v.paused;})) return;
    prior=document.activeElement;
    shown = true; mark();
    document.head.appendChild(style);
    document.body.appendChild(back); document.body.appendChild(card); card.querySelector(".sxp-x").focus({preventScroll:true});
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      card.classList.add("show"); back.classList.add("show");
    }); });
    card.querySelector(".sxp-x").addEventListener("click", close);
    card.querySelector(".sxp-no").addEventListener("click", close);
    back.addEventListener("click", close);
    document.addEventListener("keydown", onKey);
    card.querySelector("form").addEventListener("submit", function (e) {
      e.preventDefault();
      var form = e.target, btn = form.querySelector('button[type="submit"]');
      if(btn.disabled || !form.reportValidity()) return;
      var old=form.querySelector("[role=alert]");
      if(old) old.remove();
      var ctrl=new AbortController(), timer=setTimeout(function(){ctrl.abort();},20000);
      var label = btn.textContent;
      btn.disabled = true; btn.textContent = "Sending\u2026";
      fetch(form.action, { method: "POST", body: new FormData(form), signal:ctrl.signal })
        .then(function (r) { if(!r.ok) throw Error("HTTP"); return r.json(); })
        .then(function (j) {
          if (j && j.success) {
            form.innerHTML = '<p role="status" tabindex="-1" class="ml-thanks"><strong>Thank you!</strong> Your free guide is on its way \u2014 please check your inbox.</p>';
            if(!closed) form.querySelector(".ml-thanks").focus();
          } else { throw new Error("rejected"); }
        })
        .catch(function () {
          btn.disabled = false; btn.textContent = label;
          var n = document.createElement("p"); n.className = "sxp-fine";
          n.textContent = "That did not go through \u2014 please try again.";
          n.setAttribute("role","alert"); form.appendChild(n);
        }).finally(function(){clearTimeout(timer);});
    });
  }

  if (test) { show(); return; }
  var start = Date.now();
  document.addEventListener("mouseout", function (e) {
    if (!e.relatedTarget && e.clientY <= 8) show();
  });
  function fallback() {
    var depth = (window.scrollY + window.innerHeight) / Math.max(1, document.documentElement.scrollHeight);
    if (Date.now() - start > 12000 && depth > 0.5) show();
    else if (Date.now() - start > 25000) show();
  }
  window.addEventListener("scroll", fallback, { passive: true });
  setTimeout(fallback, 26000);
})();
