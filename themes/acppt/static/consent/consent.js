window.gtag = window.gtag || function(){}; // no-op tant que GA n'est pas chargé
(function () {
    var GA_ID = 'G-26N9GETWZ3';
    var CC_DOMAIN = /(^|\.)associationcppt\.fr$/.test(location.hostname) ? '; domain=.associationcppt.fr' : '';

    function read() {
        var m = document.cookie.match(/(?:^|;\s*)cc-consent=(yes|no)/);
        return m ? m[1] : null;
    }

    function save(v) {
        document.cookie = 'cc-consent=' + v + '; max-age=' + 60 * 60 * 24 * 180 +
            '; path=/' + CC_DOMAIN + '; SameSite=Lax; Secure';
    }

    function loadGA() {
        if (window.__gaLoaded) return; window.__gaLoaded = true;
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { dataLayer.push(arguments); };
        gtag('consent', 'default', {
            analytics_storage: 'denied',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied'
        });
        gtag('consent', 'update', { analytics_storage: 'granted' });
        gtag('js', new Date());
        gtag('config', GA_ID);
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        document.head.appendChild(s);
    }

    function clearGA() {
        var parts = location.hostname.split('.'), domains = [''];
        for (var i = 0; i < parts.length - 1; i++) domains.push('; domain=.' + parts.slice(i).join('.'));
        document.cookie.split(';').forEach(function (c) {
            var n = c.split('=')[0].trim();
            if (/^_ga|^_gid/.test(n)) domains.forEach(function (d) {
                document.cookie = n + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
            });
        });
    }

    function hide() { var b = document.getElementById('cc-banner'); if (b) b.remove(); }

    function show() {
        hide();
        var b = document.createElement('div');
        b.id = 'cc-banner';
        b.setAttribute('role', 'dialog');
        b.setAttribute('aria-label', 'Consentement aux cookies');
        var cur = read();
        var state = cur === 'yes' ? 'Choix actuel : mesure d\'audience acceptée'
            : cur === 'no' ? 'Choix actuel : mesure d\'audience refusée'
                : '';
        b.innerHTML =
            (state ? '<p class="cc-state">' + state + '</p>' : '') +
            '<p>Nous utilisons Google Analytics pour mesurer la fréquentation du site. ' +
            'Cet outil utilise des cookies qui ne sont déposés qu\'avec votre accord.</p>' +
            '<div class="cc-btns">' +
            '<button type="button" data-cc="no" aria-pressed="' + (cur === 'no') + '">Refuser</button>' +
            '<button type="button" data-cc="yes" aria-pressed="' + (cur === 'yes') + '">Accepter</button>' +
            '</div>';
        b.addEventListener('click', function (e) {
            var v = e.target.getAttribute('data-cc'); if (!v) return;
            save(v); hide();
            if (v === 'yes') loadGA();
            else {
                if (window.__gaLoaded) {
                    window['ga-disable-' + GA_ID] = true;                       // official opt-out : GA stop sending data
                    gtag('consent', 'update', { analytics_storage: 'denied' }); // and stop writing cookies
                }
                clearGA();
                if (window.__gaLoaded) location.reload();
            }
        });
        document.body.appendChild(b);
    }

    window.ccShow = show;

    function init() {
        var c = read();
        if (c === 'yes') loadGA();
        else if (c === null) show();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();