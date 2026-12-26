(function () {
  var ECLIPSE_PEAK_UNIX = 1786557483; // 2026-08-12 19:58:03 CEST (Budapest max)

  function formatEclipseTime(nowSeconds) {
    var elapsed = nowSeconds - ECLIPSE_PEAK_UNIX;
    var sign = elapsed < 0 ? '-' : '';
    var abs = Math.abs(elapsed);
    var totalHours = (abs / 3600).toFixed(3);
    var totalMinutes = Math.floor(abs / 60);
    var remSeconds = String(Math.floor(abs % 60)).padStart(2, '0');
    return sign + totalHours + ' ' + sign + totalMinutes + ':' + remSeconds;
  }

  function startEclipseClocks() {
    var nodes = document.querySelectorAll('[data-eclipse-clock]');
    if (!nodes.length) return;

    function update() {
      var text = formatEclipseTime(Date.now() / 1000);
      for (var i = 0; i < nodes.length; i++) {
        nodes[i].textContent = text;
      }
    }

    update();
    window.setInterval(update, 100);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ECLIPSE_PEAK_UNIX: ECLIPSE_PEAK_UNIX, formatEclipseTime: formatEclipseTime };
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', startEclipseClocks);
    } else {
      startEclipseClocks();
    }
  }
})();
