(function () {
  'use strict';
  // Built in the browser so scrapers that only read the HTML do not collect these.
  var user = ['jovanie', 'diones', 'montajes'].join('');
  var email = user + '@' + 'gmail' + '.com';
  var digits = ['63', '991', '128', '5139'];
  var phoneLink = '+' + digits.join('');
  var phoneText = '0' + digits[1] + ' ' + digits[2] + ' ' + digits[3];
  function put(sel, href, text) {
    var li = document.querySelector(sel);
    if (!li) return;
    var a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    li.appendChild(a);
  }
  put('[data-contact=email]', 'mailto:' + email, email);
  put('[data-contact=phone]', 'tel:' + phoneLink, phoneText);
  var print = document.getElementById('printBtn');
  if (print) print.addEventListener('click', function () { window.print(); });
})();
