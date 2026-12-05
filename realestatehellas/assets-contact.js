(function () {
  var TO = 'info@realestatehellas.com';
  var MSG = {
    en: ['Sending…', 'Thank you! Your message has been sent.', 'Could not send. Please email us directly.'],
    el: ['Αποστολή…', 'Ευχαριστούμε! Το μήνυμά σας εστάλη.', 'Η αποστολή απέτυχε. Στείλτε μας email.'],
    de: ['Wird gesendet…', 'Danke! Ihre Nachricht wurde gesendet.', 'Senden fehlgeschlagen. Bitte per E-Mail schreiben.'],
    fr: ['Envoi…', 'Merci ! Votre message a été envoyé.', "Échec de l'envoi. Écrivez-nous par e-mail."],
    ja: ['送信中…', 'ありがとうございます。送信しました。', '送信できませんでした。メールでご連絡ください。'],
    zh: ['发送中…', '谢谢！您的消息已发送。', '发送失败，请直接发邮件。']
  };
  var lang = (document.documentElement.lang || 'en').slice(0, 2);
  var t = MSG[lang] || MSG.en;
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form.classList || !(form.classList.contains('sppb-ajaxt-contact-form') || form.classList.contains('spproperty-agent-form') || form.classList.contains('sppb-addon-form-builder-form'))) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    var status = form.parentNode.querySelector('.sppb-ajax-contact-status, .spproperty-cont-status');
    var btn = form.querySelector('button[type=submit], button');
    var show = function (text, ok) {
      if (!status) return;
      status.style.display = 'block';
      status.textContent = text;
      status.style.color = ok ? '#2e7d32' : '#c62828';
    };
    var data = { _subject: 'realestatehellas.com: ' + (form.elements.subject ? form.elements.subject.value : ''), page: location.href };
    ['name', 'email', 'phone', 'subject', 'message'].forEach(function (n) { if (form.elements[n]) data[n] = form.elements[n].value; });
    var nl = form.querySelector('input[type=email]');
    if (nl && !data.email) { data.email = nl.value; data._subject = 'realestatehellas.com: newsletter signup'; }
    show(t[0], true);
    btn.disabled = true;
    fetch('https://formsubmit.co/ajax/' + TO, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j.success === true || j.success === 'true') { form.reset(); show(t[1], true); } else { show(t[2], false); }
    }).catch(function () { show(t[2], false); }).finally(function () { btn.disabled = false; });
  }, true);
})();
