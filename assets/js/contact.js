/* HMK홀딩스 지분투자 IR — 문의·미팅 요청 폼 */
(function () {
  'use strict';

  /* =========================================================================
     설정
     -------------------------------------------------------------------------
     FORM_ENDPOINT 를 비워 두면 방문자의 메일 프로그램이 열리면서
     작성한 내용이 그대로 담긴 메일이 만들어집니다. (서버 없이 동작)

     Formspree / Web3Forms 같은 폼 서비스를 쓰려면 발급받은 주소를
     아래 FORM_ENDPOINT 에 붙여넣기만 하면 됩니다. 그때부터는 메일
     프로그램을 열지 않고 화면에서 바로 접수됩니다.
     예) FORM_ENDPOINT: 'https://formspree.io/f/xxxxxxxx'
     ========================================================================= */
  var CONFIG = {
    FORM_ENDPOINT: '',
    CONTACT_EMAIL: 'contact@hmkholdings.com'
  };

  var form = document.getElementById('irForm');
  if (!form) return;

  var msgBox = document.getElementById('formMsg');
  var copyBtn = document.getElementById('copyBtn');
  var submitBtn = document.getElementById('submitBtn');
  var lastBody = '';

  var LABELS = {
    name: '성함',
    company: '회사 / 소속',
    title: '직함',
    email: '이메일',
    phone: '연락처',
    type: '문의 유형',
    scale: '검토 중인 투자 규모',
    meeting: '희망 미팅 방식',
    date: '희망 일정',
    message: '문의 내용'
  };
  var REQUIRED = ['name', 'email', 'phone', 'type', 'message'];

  function setError(field, on) {
    var wrap = field.closest('.field');
    if (wrap) wrap.classList.toggle('field--err', !!on);
  }

  function showMsg(kind, html) {
    msgBox.className = 'form__msg ' + (kind === 'ok' ? 'is-ok' : 'is-bad');
    msgBox.innerHTML = html;
    msgBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function buildBody(data) {
    var lines = ['HMK 홀딩스그룹 지분투자 문의', '─────────────────────────────', ''];
    Object.keys(LABELS).forEach(function (key) {
      var v = (data[key] || '').trim();
      if (!v) return;
      if (key === 'message') {
        lines.push('[' + LABELS[key] + ']');
        lines.push(v);
      } else {
        lines.push(LABELS[key] + ' : ' + v);
      }
    });
    lines.push('');
    lines.push('─────────────────────────────');
    lines.push('보낸 곳 : HMK홀딩스 지분투자 IR 홈페이지');
    lines.push('작성 시각 : ' + new Date().toLocaleString('ko-KR'));
    return lines.join('\n');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var data = {};
    var firstBad = null;

    Object.keys(LABELS).forEach(function (key) {
      var el = form.elements[key];
      if (!el) return;
      data[key] = el.value || '';
      var bad = REQUIRED.indexOf(key) > -1 && !data[key].trim();
      if (key === 'email' && data[key].trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data[key])) bad = true;
      setError(el, bad);
      if (bad && !firstBad) firstBad = el;
    });

    if (firstBad) {
      showMsg('bad', '표시된 항목을 확인해 주세요. 성함, 이메일, 연락처, 문의 유형, 문의 내용은 반드시 입력해야 합니다.');
      firstBad.focus();
      return;
    }

    var agree = form.elements['agree'];
    if (agree && !agree.checked) {
      showMsg('bad', '개인정보 수집·이용에 동의해 주셔야 문의를 보낼 수 있습니다.');
      agree.focus();
      return;
    }

    var body = buildBody(data);
    lastBody = body;
    var subject = '[지분투자 문의] ' + data.name + (data.company ? ' · ' + data.company : '') + ' — ' + data.type;

    if (CONFIG.FORM_ENDPOINT) {
      submitBtn.disabled = true;
      submitBtn.textContent = '보내는 중…';
      fetch(CONFIG.FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ subject: subject, message: body, _replyto: data.email, data: data })
      }).then(function (res) {
        if (!res.ok) throw new Error('bad status');
        form.reset();
        showMsg('ok',
          '<b>문의가 접수되었습니다.</b><br>영업일 기준 1~2일 안에 ' +
          '<a href="mailto:' + CONFIG.CONTACT_EMAIL + '">' + CONFIG.CONTACT_EMAIL + '</a> 에서 회신드리겠습니다.');
      }).catch(function () {
        showMsg('bad',
          '전송 중 문제가 생겼습니다. 아래 버튼으로 내용을 복사하신 뒤 ' +
          '<a href="mailto:' + CONFIG.CONTACT_EMAIL + '">' + CONFIG.CONTACT_EMAIL + '</a> 으로 보내주세요.');
        if (copyBtn) copyBtn.hidden = false;
      }).then(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = '문의 보내기';
      });
      return;
    }

    /* 메일 프로그램으로 전달 */
    var href = 'mailto:' + CONFIG.CONTACT_EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
    window.location.href = href;

    showMsg('ok',
      '<b>메일 작성 창을 열었습니다.</b><br>' +
      '작성하신 내용이 그대로 담겨 있으니 보내기만 누르시면 됩니다. ' +
      '창이 열리지 않았다면 아래 <b>내용 복사</b>를 누른 뒤 ' +
      '<a href="mailto:' + CONFIG.CONTACT_EMAIL + '">' + CONFIG.CONTACT_EMAIL + '</a> 으로 보내주세요.');
    if (copyBtn) copyBtn.hidden = false;
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = lastBody || '';
      if (!text) return;
      var done = function () {
        copyBtn.textContent = '복사했습니다';
        setTimeout(function () { copyBtn.textContent = '내용 복사'; }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* 무시 */ }
    document.body.removeChild(ta);
  }
})();
