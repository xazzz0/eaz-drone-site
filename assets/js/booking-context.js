(function () {
  'use strict';
  var form = document.getElementById('quick-quote');
  var details = document.getElementById('full-request');
  var choice = form.elements.service;
  var service = new URLSearchParams(location.search).get('service');
  if (service === 'construction-progress') choice.value = 'Construction progress';
  if (service === 'property-media') choice.value = 'Property photography';
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var fields = form.elements;
    var body = ['Hi Andrew,', '', 'Please quote ' + choice.value + ' in ' + fields.city.value.trim() + '.',
      fields.notes.value.trim(), '', 'Thanks,', fields.customer.value.trim()].join('\r\n');
    document.getElementById('draft-status').textContent =
      'Send the draft in your email app. If it did not open, use the web form below or email info@eazdrones.com.';
    location.href = 'mailto:info@eazdrones.com?subject=' + encodeURIComponent('Quote request - ' + choice.value) +
      '&body=' + encodeURIComponent(body);
  });
  form.inert = false;
  // Only load Google Forms on request. Keep the same frame if the visitor collapses it.
  function showForm() {
    var template = document.getElementById('request-embed');
    if (details.open && template) template.replaceWith(template.content);
  }
  details.addEventListener('toggle', showForm);
  details.open = location.hash === '#full-request';
  showForm();
})();
