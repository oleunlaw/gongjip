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
