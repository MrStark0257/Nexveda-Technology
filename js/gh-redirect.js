/* The site lives on nexvedatechnology.com. Root links such as /services/websites/ and the
   /api/contact form only work there, so visitors on any GitHub Pages copy
   (<user>.github.io/<repo>/...) are sent to the same page on the real domain. */
(function () {
  if (!/\.github\.io$/i.test(location.hostname)) return;
  var path = location.pathname.replace(/^\/[^/]+/, '') || '/';
  location.replace('https://nexvedatechnology.com' + path + location.search + location.hash);
})();
