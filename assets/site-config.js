/* =====================================================================
   Sensorise website – settings you can change
   ===================================================================== */
window.SITE_CONFIG = {

  /* Google Analytics 4 Measurement ID.
     Find it in Google Analytics: Admin -> Data streams -> your website -> Measurement ID.
     It looks like G-AB12CD34EF. Replace G-XXXXXXXXXX below, keep the quotes.
     Until a real ID is set, analytics stays off and nothing is sent. */
  GA_ID: 'G-XXXXXXXXXX'

};

/* =====================================================================
   Light / dark mode (the website is light by default; visitors can switch)
   ===================================================================== */
(function () {
  var js = document.createElement('script'); js.src = 'assets/theme.js'; js.defer = true;
  document.head.appendChild(js);
})();

/* Live connection layer on the Connected Vehicles photo (home page and Connected Vehicles page) */
document.addEventListener('DOMContentLoaded', function () {
  if (!document.querySelector('img[src*="connected-vehicles.jpg"][src*="w=1760"],img[src*="connected-vehicles.jpg"][src*="w=2400"]')) return;
  var s = document.createElement('script'); s.src = 'assets/vehicles-fx.js'; s.defer = true; document.body.appendChild(s);
});
