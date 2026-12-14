/* ===== 여기만 채우면 됩니다 (빈칸이면 시안 상태) ===== */
var CONFIG = {
  PHONE: '010-3583-4544',  // 모든 [전화하기]·[통화하기] 버튼에 들어감 (하단 대표전화 02-598-4544는 HTML에 따로 적음)
  KAKAO_URL: 'https://pf.kakao.com/_vYxceX/chat',  // 카카오톡 채널 채팅 (채널 홈: pf.kakao.com/_vYxceX, 2026-12-03 변경)
  GA_ID: 'G-37MH5EN34K'  // GA4 측정 ID (성범죄와 별도 속성, 스트림: xn--ob0b53yktancv03ap7mrmb744cmfa.com = 공무집행방해박석주.com)
};
/* ================================================== */

(function () {
  var tel = CONFIG.PHONE.replace(/[^0-9+]/g, '');

  document.querySelectorAll('[data-act="call"]').forEach(function (a) {
    if (tel && a.getAttribute('href') === '#') a.href = 'tel:' + tel; // 하단 대표전화(02)는 그대로 둠
  });
  document.querySelectorAll('[data-act="kakao"]').forEach(function (a) {
    if (CONFIG.KAKAO_URL) a.href = CONFIG.KAKAO_URL;
  });
  document.querySelectorAll('[data-fill="phone"]').forEach(function (el) {
    if (CONFIG.PHONE) { el.textContent = CONFIG.PHONE; el.classList.remove('ph'); }
  });

  // GA4: 측정 ID가 있을 때만 불러옴
  if (CONFIG.GA_ID) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + CONFIG.GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', CONFIG.GA_ID);
  }

  // 전화·카톡·약력 보기 클릭 이벤트 (GA4 이벤트 이름: click_call / click_kakao / click_profile)
  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-act]');
    if (!a) return;
    var name = 'click_' + a.getAttribute('data-act'); // click_call / click_kakao / click_profile(약력 보기)
    if (window.gtag) {
      gtag('event', name, {
        page_type: document.body.getAttribute('data-page') || '',
        button_location: a.getAttribute('data-loc') || '',
        transport_type: 'beacon'
      });
    }
    if (a.getAttribute('href') === '#') e.preventDefault(); // 아직 번호·링크 없음(시안)
  });
})();

/* ===== Q&A 시안 (2026-12-14) ===== */
(function () {
  function openQ() {
    var m = location.hash.match(/^#q(\d+)$/); if (!m) return;
    var d = document.getElementById('q' + m[1]); if (!d) return;
    var all = d.closest('.qa-all'); if (all) all.open = true;
    d.open = true; d.classList.remove('flash'); void d.offsetWidth; d.classList.add('flash');
    setTimeout(function () { d.scrollIntoView({behavior: 'smooth', block: 'start'}); }, 30);
  }
  window.addEventListener('hashchange', openQ); openQ();
  document.addEventListener('click', function (e) {
    var v = e.target.closest('.qa-vid[data-yt]');
    if (v && !v.querySelector('iframe')) {
      v.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v.dataset.yt + '?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
    }
    var s = e.target.closest('.st');
    if (s) {
      document.querySelectorAll('.st').forEach(function (b) { b.classList.toggle('on', b === s); });
      document.querySelectorAll('.sp').forEach(function (p) { p.classList.toggle('on', p.dataset.sp === s.dataset.st); });
    }
  });
  document.querySelectorAll('.qa').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open && window.gtag) gtag('event', 'qa_open', {question: d.id, page_type: document.body.getAttribute('data-page') || ''});
    });
  });
})();
