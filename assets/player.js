(function () {
  var D = window.DAY, a = new Audio(D.audio), items = [].slice.call(document.querySelectorAll('li'));
  var playBtn = document.getElementById('play'), repBtn = document.getElementById('rep'), bar = document.querySelector('.bar i');
  var stopAt = null, repeat = false, single = -1, PRE = 0.35; // start a little before the word so the speaker/earbuds wake up first
  a.preload = 'auto';
  function idxAt(t) { var k = -1; D.t.forEach(function (s, i) { if (t + 0.05 >= s) k = i; }); return k; }
  function mark(i) { items.forEach(function (li, j) { li.classList.toggle('now', j === i); }); }
  function setBtn() { playBtn.textContent = a.paused ? '▶ 전체 듣기' : '❚❚ 일시정지'; }
  a.addEventListener('timeupdate', function () {
    if (a.duration) bar.style.width = (a.currentTime / a.duration * 100) + '%';
    if (stopAt !== null && a.currentTime >= stopAt) {
      if (repeat && single >= 0) { a.currentTime = Math.max(0, D.t[single] - PRE); return; }
      a.pause(); stopAt = null; single = -1; mark(-1); setBtn(); return;
    }
    if (single < 0) mark(idxAt(a.currentTime));
  });
  a.addEventListener('ended', function () {
    if (repeat && single < 0) { a.currentTime = 0; a.play(); return; }
    mark(-1); bar.style.width = '0'; setBtn();
  });
  a.addEventListener('play', setBtn); a.addEventListener('pause', setBtn);
  playBtn.onclick = function () {
    if (!a.paused && single < 0) { a.pause(); return; }
    stopAt = null; single = -1; if (a.ended) a.currentTime = 0; a.play();
  };
  repBtn.onclick = function () { repeat = !repeat; repBtn.classList.toggle('on', repeat); repBtn.textContent = repeat ? '반복 ON' : '반복 OFF'; };
  items.forEach(function (li, i) {
    li.onclick = function () {
      single = i; stopAt = (i + 1 < D.t.length ? D.t[i + 1] : a.duration || 1e9) - 0.6;
      a.currentTime = Math.max(0, D.t[i] - PRE); mark(i); a.play();
    };
  });
})();
