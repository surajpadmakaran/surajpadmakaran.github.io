// One handler for both embedded guide pickers. The popup owns its own handler.
(() => {
  const live = /^(www\.)?surajpadmakaran\.com$/.test(location.hostname);
  const endpoint = 'https://assets.mailerlite.com/jsonp/2871942/forms/206995865167988405/subscribe';
  document.querySelectorAll('form.ml-subscribe-form[data-mag-action]').forEach(form => {
    const button = form.querySelector('[type="submit"]');
    const status = document.createElement('p');
    status.setAttribute('role','status');
    status.hidden = true;
    form.append(status);
    function message(text, error=false) {
      status.className = error ? 'se-error' : 'mag-preview-status';
      status.textContent = text;
      status.hidden = false;
    }
    function fallback() {
      message('We could not confirm your signup. Try again or use the ',true);
      const link = document.createElement('a');
      link.href='https://preview.mailerlite.io/forms/2871942/206995865167988405/share';
      link.textContent='MailerLite signup page';
      status.append(link);
    }
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (form.getAttribute('aria-busy') === 'true') return;
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      if (!data.get('fields[guide]')) return message('Please choose a guide.',true);
      if (!live) return message('Preview only. No email was submitted.');
      if (form.action !== endpoint) return fallback();
      button.disabled=true;
      form.setAttribute('aria-busy','true');
      message('Sending…');
      const controller = new AbortController();
      const timer = setTimeout(()=>controller.abort(),20000);
      try {
        const response = await fetch(endpoint,{method:'POST',body:data,signal:controller.signal});
        if (!response.ok || !(await response.json()).success) throw Error('Signup failed');
        const result=document.createElement('div');
        result.className='se-success';
        result.setAttribute('role','status');
        result.textContent='Check your inbox for your guide. If it doesn’t arrive, check your spam folder.';
        result.tabIndex=-1;
        form.replaceWith(result);
        result.focus();
      } catch { fallback(); }
      finally { clearTimeout(timer); button.disabled=false; form.removeAttribute('aria-busy'); }
    });
    if (live) form.action=form.dataset.magAction;
    button.disabled=false;
  });
})();
