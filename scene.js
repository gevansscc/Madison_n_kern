// Pixel-art tower. Scene.alt is the floor the elevator is at (0-70); Scene.to(floor) rides there.
const Scene = (() => {
  const cv = document.getElementById('scene'), g = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const FH = 30, C = {k:'#17111c',c:'#f8e9c6',r:'#c8321f',g:'#e9aa35',t:'#1d6a68',w:'#6d3b22',s:'#eab48a',d:'#c98a62',W:'#ffffff',n:'#33405e',b:'#a9b8a8',o:'#dd6a2b',h:'#3a2030',y:'#f3c64f',e:'#7a7f86',q:'#54201a'};
  const SP = {
    man: ['..nnnnnn..','..nnnnnn..','..kkkkkk..','nnnnnnnnnn','..ssssss..','..sksskd..','..sssssd..','...sssd...','.nnWWWWnn.','nnnnWrnnnn','nnnnWrnnnn','nnnnnrnnnn','nnnnnnnnnn','snnnnnnnns','.nnnnnnnn.','.nnnkknnn.','.nnn..nnn.','.nnn..nnn.','.kkk..kkk.'],
    woman: ['...qqqq...','..qqqqqq..','..qqqqqq..','.qqsssqq..','.qsksskq..','..sssssd..','..ssrrsd..','...sssd...','..tWWWWt..','.tttWWttt.','.tttttttt.','.sttttttts','.s.tttt..s','.sttttttts','..tttttt..','..tttttt..','...s..s...','...s..s...','...kk.kk..'],
    cab: ['.........kkkkkkkkkkk........','........kybbbkbbbbyk........','.......kybbbbkbbbbbyk.......','.kkkkkkkyyyyykyyyyyykkkkkkk.','kyyyyyyyyyyyykyyyyyyyyyyyyyk','kWyyyyyykWkWkWkWkWyyyyyyyyrk','kyyyyyyyWkWkWkWkWkyyyyyyyyyk','kkkkeekkkkkkkkkkkkkkkeekkkkk','...keek.............keek....','....kk...............kk.....']
  };
  let W, H, S, small, alt = 0, from = 0, goal = 0, t0 = 0, dur = 0, who = 'man', riding = false, puff = 0, last = 0, landed = null;
  const hash = (a, b = 0) => { let x = Math.imul(a + 71, 374761393) ^ Math.imul(b + 13, 668265263); x = Math.imul(x ^ x >>> 13, 1274126177); return ((x ^ x >>> 16) >>> 0) / 4294967296; };
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
  const spr = (a, x, y) => a.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') R(x + i, y + j, 1, 1, C[r[i]]); });
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  const SKY = ['#c8321f', '#b02a26', '#7c2136', '#46193b', '#21142f', '#17111c'];
  const sky = v => { v = Math.max(0, Math.min(4.99, v)); const i = v | 0; return mix(SKY[i], SKY[i + 1], v - i); };

  function size() {
    const r = cv.getBoundingClientRect(); small = innerWidth <= 700;
    S = small ? 3 : Math.max(2, Math.round(Math.min(r.height / 230, r.width / 330)));
    W = cv.width = Math.ceil(r.width / S); H = cv.height = Math.ceil(r.height / S); draw(performance.now());
  }
  function office(x, y, w, n, k) {
    const v = hash(n, k), wall = v < .16 ? '#2a1d30' : [C.t, C.g, C.o, '#8c4a2a', '#d9c79c'][hash(n, k + 9) * 5 | 0], f = y + FH - 4;
    R(x, y, w, FH - 4, wall); if (v < .16) { R(x + w / 2 - 6, y + 5, 12, 10, '#3b2a40'); return; }
    R(x, y, w, 2, 'rgba(23,17,28,.35)');
    const m = hash(n, k + 21) * 6 | 0;
    if (m === 0) { spr(hash(n, k + 4) < .5 ? SP.man : SP.woman, x + 6, f - 19); R(x + 19, f - 9, 17, 2, C.k); R(x + 21, f - 7, 2, 7, C.k); R(x + 32, f - 7, 2, 7, C.k); R(x + 23, f - 14, 7, 5, C.b); R(x + 24, f - 16, 5, 2, C.W); }
    if (m === 1) { R(x + 7, y + 5, 11, 14, C.k); R(x + 8, y + 6, 9, 12, C.c); R(x + 10, y + 8, 5, 5, C.r); R(x + 10, y + 14, 5, 1, C.k); R(x + 23, y + 5, 11, 14, C.k); R(x + 24, y + 6, 9, 12, C.g); R(x + 24, y + 12, 9, 3, C.k); }
    if (m === 2) { for (let i = 0; i < 12; i++) R(x + 5 + i, f - 9 - i * .7, 2, 2, C.w); R(x + 7, f - 8, 1, 8, C.k); R(x + 15, f - 13, 1, 13, C.k); spr(SP.woman, x + 21, f - 19); }
    if (m === 3) { R(x + 5, f - 8, 24, 5, C.r); R(x + 5, f - 12, 24, 4, '#8e2015'); R(x + 6, f - 3, 2, 3, C.k); R(x + 26, f - 3, 2, 3, C.k); R(x + 33, f - 5, 5, 5, C.k); R(x + 35, f - 13, 1, 8, '#2f5a36'); R(x + 32, f - 14, 3, 4, '#2f5a36'); R(x + 36, f - 15, 3, 5, '#2f5a36'); }
    if (m === 4) { R(x + 8, f - 10, 24, 2, C.k); R(x + 10, f - 8, 1, 8, C.k); R(x + 29, f - 8, 1, 8, C.k); R(x + 12, f - 15, 4, 5, '#b9571a'); R(x + 13, f - 17, 2, 2, C.c); R(x + 19, f - 14, 3, 4, C.W); R(x + 25, f - 16, 3, 6, '#2f5a36'); R(x + 17, y + 3, 8, 6, C.c); R(x + 20, y + 4, 1, 3, C.k); }
    if (m === 5) { spr(SP.man, x + 4, f - 19); spr(SP.woman, x + 24, f - 19); R(x + 15, y + 4, 8, 3, C.c); }
  }
  function draw(t) {
    const cam = alt * FH, base = Math.round(H * (small ? .9 : .87) - (small ? H * .22 : H * .3) * Math.min(1, alt / 5));
    const Y = wy => Math.round(base - wy + cam);
    for (let i = 0; i < 7; i++) R(0, i * H / 7, W, H / 7 + 1, sky(alt / 70 * 4.2 + (6 - i) * .1));
    if (alt > 22) for (let i = 0; i < 60; i++) if (hash(i, 5) < (alt - 22) / 40) R(hash(i, 1) * W, hash(i, 2) * H * .8, 1, 1, hash(i, (t / 600 | 0) % 9) > .15 ? C.c : C.g);
    // sun, then moon
    const sr = small ? 17 : 33, sx = small ? W * .3 : W * .53, sy = H * (small ? .24 : .17) + cam * .09;
    disc(sx, sy, sr, C.g); if (alt > 38) disc(W * .5, H * .2 + (70 - alt) * -3, 13, C.c);
    // skyline
    for (const [p, col, lit, hi, sd] of [[.1, mix('#8f2320', '#2c1836', Math.min(1, alt / 40)), 0, 1.15, 3], [.22, '#2a1424', 1, .8, 8]]) {
      let x = -4, i = 0; while (x < W) {
        const w = 13 + (hash(i, sd) * 20 | 0), h = (.25 + hash(i, sd + 1) * .55) * H * hi, top = Math.round(base - h + cam * p);
        R(x, top, w, H - top + 400, col); if (hash(i, sd + 2) > .6) R(x + w / 2, top - 9, 1, 9, col); if (hash(i, sd + 2) < .3) R(x + 3, top - 5, w - 6, 5, col);
        if (lit) for (let a = top + 4; a < Math.min(H, top + 150); a += 6) for (let b = x + 3; b < x + w - 3; b += 5) if (hash(a - top, b * 3) > .72) R(b, a, 2, 3, C.g);
        x += w + (hash(i, sd + 3) * 4 | 0); i++;
      }
    }
    // tower
    const rw = small ? 40 : 42, rooms = small ? 1 : Math.max(1, Math.min(3, ((W * .4 - 30) / (rw + 3)) | 0)), tw = 30 + rooms * (rw + 3) + 3, tx = Math.round(small ? W - tw - 3 : W - tw - W * .04), sh = 26;
    const f0 = Math.max(0, Math.floor((cam + base - H) / FH) - 1), f1 = Math.min(70, Math.ceil((cam + base) / FH) + 1);
    R(tx - 3, Y(71 * FH), tw + 6, 71 * FH, C.k);
    g.font = '8px "Press Start 2P"'; g.textBaseline = 'top'; g.textAlign = 'center';
    for (let f = f0; f <= f1; f++) {
      const y = Y((f + 1) * FH); R(tx, y + 2, sh, FH - 2, '#2a1d30'); R(tx + 2, y + 2, 1, FH - 2, '#4a3350'); R(tx + sh - 3, y + 2, 1, FH - 2, '#4a3350');
      g.fillStyle = '#8f7362'; g.fillText(f || 'L', tx + sh / 2 + 1, y + 13);
      for (let k = 0; k < rooms; k++) { const x = tx + sh + 3 + k * (rw + 3);
        if (f) office(x, y + 2, rw, f, k); else { R(x, y + 2, rw, FH - 2, '#8c4a2a'); R(x + 4, y + 8, rw - 8, FH - 8, C.g); R(x + rw / 2 - 1, y + 8, 2, FH - 8, C.k); R(x + 7, y + 11, 11, FH - 14, C.c); R(x + rw - 18, y + 11, 11, FH - 14, C.c); } }
      R(tx - 3, y, tw + 6, 2, f % 10 ? '#4a3350' : C.g);
    }
    // awning sign and roof
    if (alt < 12) { const y = Y(FH) - 4; R(tx + sh - 1, y - 9, tw - sh + 7, 15, C.k); R(tx + sh, y - 8, tw - sh + 5, 13, C.r); g.fillStyle = C.c; g.fillText(rooms > 1 ? 'M & KERN' : 'M&K', tx + sh + (tw - sh + 6) / 2, y - 5); }
    const ry = Y(71 * FH); if (ry > -60) { R(tx + 6, ry - 10, tw - 12, 10, C.k); const on = still.matches || (t / 700 | 0) % 6; ['K', '&', 'M'].forEach((c, i) => { g.fillStyle = on || i ? C.r : '#5a2350'; g.fillText(c, tx + tw / 2 + 12 - i * 12, ry - 24); }); R(tx + tw / 2 - 18, ry - 14, 36, 2, C.g); }
    // elevator
    if (riding || alt > 0) { const y = base - FH; R(tx + sh / 2, 0, 1, Math.max(0, y + 2), '#a38a6a'); R(tx + 1, y + 2, sh - 2, FH - 3, C.g); R(tx + 3, y + 5, sh - 6, FH - 9, C.c); R(tx + 3, y + 5, sh - 6, 2, '#fff6de'); spr(SP[who], tx + 8, base - 23); }
    // street
    const gy = Y(0); if (gy < H) { R(0, gy, W, H - gy, '#2f2434'); R(0, gy, W, 3, C.b); R(0, gy + 3, W, 1, C.k); for (let x = 4; x < W; x += 22) R(x, gy + 15, 11, 2, C.c);
      const lx = tx - 34; R(lx, gy - 40, 2, 40, C.k); R(lx - 6, gy - 41, 10, 2, C.k); R(lx - 8, gy - 39, 5, 3, C.y);
      if (!riding && !alt) { const mx = tx - 20; R(mx - 1, gy - 1, 14, 1, C.k); spr(SP[who], mx, gy - 19); R(mx + 10, gy - 9, 7, 5, C.w); R(mx + 12, gy - 10, 3, 1, C.k); }
      const cx = still.matches ? W * .3 : (t / 28) % (W + 260) - 40; spr(SP.cab, Math.round(cx), gy + 5); }
  }
  function disc(x, y, r, c) { for (let j = -r; j < r; j += 2) { const w = Math.round(Math.sqrt(r * r - j * j)); R(x - w, y + j, w * 2, 2, c); } }
  function loop(t) {
    requestAnimationFrame(loop); if (t - last < 33) return; last = t;
    if (alt !== goal) { const p = still.matches ? 1 : Math.min(1, (t - t0) / dur), e = p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2; alt = from + (goal - from) * e; if (p >= 1) { alt = goal; landed && landed(); landed = null; } }
    else if (still.matches) return;
    draw(t);
  }
  addEventListener('resize', size); new MutationObserver(() => requestAnimationFrame(size)).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  size(); document.fonts && document.fonts.load('8px "Press Start 2P"').then(() => draw(performance.now()), () => {}); requestAnimationFrame(loop);
  return {
    get alt() { return alt; },
    set(f) { alt = goal = f; draw(performance.now()); },
    board(b) { riding = b; draw(performance.now()); },
    to(f, cb) { from = alt; goal = f; t0 = performance.now(); dur = 500 + Math.abs(f - from) * 130; if (f === alt) { cb && cb(); return; } landed = cb; },
    cast(w) { if (w) { who = w; draw(performance.now()); } return who; }
  };
})();
