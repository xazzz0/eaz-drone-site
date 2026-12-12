(function () {
  'use strict';
  var link = document.getElementById('open-request');
  var url = new URL(link.href);
  var service = new URLSearchParams(location.search).get('service');
  // Match the Google Form's project type choices. Never forward the raw query.
  if (service === 'construction-progress') {
    url.searchParams.set('entry.2121460144', 'Construction Progress Photography');
  } else if (service === 'property-media') {
    url.searchParams.set('entry.2121460144', 'Real Estate Photography & Videography');
  }
  link.href = url.href;
  url.searchParams.set('embedded', 'true');
  var frame = document.createElement('iframe');
  frame.title = 'EAZ Drones booking request form';
  frame.src = url.href;
  document.getElementById('full-request').appendChild(frame);
})();
