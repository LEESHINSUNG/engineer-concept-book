/* 직접 해 보기 위젯 (계산기 등) */
window.WIDGETS = window.WIDGETS || {};
(function () {
  const toInt = (ip) => ip.split(".").reduce((a, o) => (a << 8) + (+o), 0) >>> 0;
  const toIp = (n) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join(".");
  const valid = (ip) => /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.test(ip) && ip.split(".").every((o) => +o <= 255);
  const maskOf = (p) => (p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0);
  const bin = (n) => n.toString(2).padStart(32, "0");
  const fmt = (n) => n.toLocaleString("ko-KR");

  const row = (k, v) => `<tr><td>${k}</td><td><code>${v}</code></td></tr>`;

  /* 서브넷 계산기 */
  window.WIDGETS["subnet-calc"] = function (root) {
    root.innerHTML = `
      <div class="w-form">
        <label>IP 주소 <input class="w-ip" value="192.168.1.10" spellcheck="false"></label>
        <label>프리픽스 <b class="w-pv">/24</b> <input class="w-p" type="range" min="0" max="32" value="24"></label>
      </div>
      <div class="w-bits"></div>
      <div class="tbl-wrap"><table class="w-out"></table></div>
      <p class="w-hint">💡 슬라이더를 /24 → /26 → /30으로 움직이면서 '사용 가능한 호스트 수'가 어떻게 줄어드는지 보세요.</p>`;
    const ipEl = root.querySelector(".w-ip"), pEl = root.querySelector(".w-p");
    const draw = () => {
      const p = +pEl.value; root.querySelector(".w-pv").textContent = "/" + p;
      if (!valid(ipEl.value.trim())) { root.querySelector(".w-out").innerHTML = row("오류", "올바른 IPv4 주소를 입력하세요 (예: 10.0.1.25)"); root.querySelector(".w-bits").innerHTML = ""; return; }
      const ip = toInt(ipEl.value.trim()), m = maskOf(p), net = (ip & m) >>> 0, bc = (net | (~m >>> 0)) >>> 0;
      const total = 2 ** (32 - p);
      const usable = p >= 31 ? (p === 31 ? 2 : 1) : total - 2;
      const b = bin(ip);
      root.querySelector(".w-bits").innerHTML =
        `<div class="w-bitline">${[0, 1, 2, 3].map((o) => b.slice(o * 8, o * 8 + 8).split("").map((c, i) =>
          `<span class="${o * 8 + i < p ? "nb" : "hb"}">${c}</span>`).join("")).join('<i>.</i>')}</div>
         <div class="w-legend"><span class="nb">■</span> 네트워크 부분 ${p}비트 &nbsp; <span class="hb">■</span> 호스트 부분 ${32 - p}비트</div>`;
      root.querySelector(".w-out").innerHTML =
        row("서브넷 마스크", `${toIp(m)}`) +
        row("네트워크 주소", `${toIp(net)}/${p}`) +
        row("브로드캐스트 주소", p >= 31 ? "없음 (/31·/32)" : toIp(bc)) +
        row("사용 가능한 범위", p >= 31 ? `${toIp(net)} ~ ${toIp(bc)}` : `${toIp(net + 1)} ~ ${toIp(bc - 1)}`) +
        row("전체 주소 수", fmt(total)) +
        row("사용 가능한 호스트 수", `${fmt(usable)}${p < 31 ? " (전체 − 네트워크 − 브로드캐스트)" : ""}`);
    };
    ipEl.oninput = draw; pEl.oninput = draw; draw();
  };

  /* 서브넷 나누기 */
  window.WIDGETS["subnet-split"] = function (root) {
    root.innerHTML = `
      <div class="w-form">
        <label>나눌 네트워크 <input class="w-net" value="192.168.1.0/24" spellcheck="false"></label>
        <label>몇 개로? <select class="w-n">${[2, 4, 8, 16, 32].map((n) => `<option ${n === 4 ? "selected" : ""}>${n}</option>`).join("")}</select></label>
      </div>
      <p class="w-sum"></p>
      <div class="tbl-wrap"><table class="w-out"></table></div>`;
    const nEl = root.querySelector(".w-net"), cEl = root.querySelector(".w-n");
    const draw = () => {
      const mt = nEl.value.trim().match(/^([\d.]+)\/(\d{1,2})$/);
      const out = root.querySelector(".w-out"), sum = root.querySelector(".w-sum");
      if (!mt || !valid(mt[1]) || +mt[2] > 30) { out.innerHTML = row("오류", "예: 192.168.1.0/24 처럼 입력하세요"); sum.textContent = ""; return; }
      const p = +mt[2], n = +cEl.value, borrow = Math.log2(n), np = p + borrow;
      if (np > 30) { out.innerHTML = row("오류", `/${np}는 너무 작아요. 개수를 줄여 보세요`); sum.textContent = ""; return; }
      const base = (toInt(mt[1]) & maskOf(p)) >>> 0, size = 2 ** (32 - np);
      sum.innerHTML = `호스트 부분에서 <b>${borrow}비트</b>를 빌려 /${p} → <b>/${np}</b> 서브넷 ${n}개. 각 서브넷은 주소 ${fmt(size)}개, 사용 가능 <b>${fmt(size - 2)}대</b>.`;
      let h = `<thead><tr><th>#</th><th>서브넷</th><th>사용 가능한 범위</th><th>브로드캐스트</th></tr></thead><tbody>`;
      for (let i = 0; i < n; i++) {
        const s = base + i * size;
        h += `<tr><td>${i + 1}</td><td><code>${toIp(s)}/${np}</code></td><td><code>${toIp(s + 1)} ~ ${toIp(s + size - 2)}</code></td><td><code>${toIp(s + size - 1)}</code></td></tr>`;
      }
      out.innerHTML = h + "</tbody>";
    };
    nEl.oninput = draw; cEl.onchange = draw; draw();
  };
})();
