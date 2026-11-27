const canvasCS = document.getElementById("canvasCS");
if (canvasCS) {
  const ctx = canvasCS.getContext("2d");
  const ovCS = document.getElementById("overlay-cs");
  const tiendaCS = document.getElementById("tienda-cs");
  const btnCS = document.getElementById("btn-iniciar-cs");

  const plano = [
    "111111111111", "100000000001", "102200002201", "102000000201",
    "100003300001", "100003300001", "102000000201", "102200002201",
    "100000000001", "111111111111"
  ];
  const mapa = plano.map(f => f.split("").map(Number));

  const nombres = ["Vape Adulterado", "Fentanilo / Mezcla", "Adicción Química", "Alcohol Excesivo", "Pastillas Sin Receta", "Dependencia"];
  let activo = false, tiendaAbierta = false;
  let px = 2.5, py = 4.5, dirX = 1, dirY = 0, planeX = 0, planeY = 0.66;
  let vida = 100, dinero = 800, kills = 0, arma = "pistola", retroceso = 0, fogonazo = 0, anim = 0, danoFlash = 0;
  let teclas = {}, enemigos = [];

  const armas = {
    pistola: { n: "USP-S Táctica", d: 45, c: "#94a3b8", l: 115 },
    smg:     { n: "MP5-Navy", d: 70, c: "#38bdf8", l: 145 },
    rifle:   { n: "M4A1-S Carabina", d: 100, c: "#facc15", l: 175 }
  };

  function hud() {
    document.getElementById("cs-vida").textContent = `${Math.max(0, vida)} HP`;
    document.getElementById("cs-dinero").textContent = `$${dinero}`;
    document.getElementById("cs-arma").textContent = armas[arma].n;
    document.getElementById("cs-kills").textContent = kills;
    document.getElementById("tienda-saldo").textContent = `$${dinero}`;
  }

  function spawn() {
    const pts = [{x: 9.5, y: 1.5}, {x: 9.5, y: 8.5}, {x: 1.5, y: 8.5}, {x: 6.5, y: 1.5}, {x: 6.5, y: 8.5}];
    const sp = pts[Math.floor(Math.random() * pts.length)];
    enemigos.push({ x: sp.x, y: sp.y, hp: 100, vel: 0.013 + Math.min(0.012, kills * 0.0007), n: nombres[Math.floor(Math.random() * nombres.length)], cd: 0 });
  }

  window.comprarItem = function(t) {
    if (t === "smg" && dinero >= 1500) { dinero -= 1500; arma = "smg"; }
    else if (t === "rifle" && dinero >= 2700) { dinero -= 2700; arma = "rifle"; }
    else if (t === "vida" && dinero >= 600 && vida < 100) { dinero -= 600; vida = Math.min(100, vida + 50); }
    hud();
  };

  btnCS.onclick = () => {
    activo = true; tiendaAbierta = false; px = 2.5; py = 4.5; dirX = 1; dirY = 0; planeX = 0; planeY = 0.66;
    vida = 100; dinero = 800; kills = 0; arma = "pistola"; enemigos = [];
    ovCS.style.display = "none"; tiendaCS.style.display = "none"; hud();
    spawn(); spawn();
    try { canvasCS.requestPointerLock(); } catch (e) {}
    requestAnimationFrame(loop);
  };
  document.addEventListener("keydown", (e) => {
    teclas[e.key.toLowerCase()] = true;
    if (e.key.toLowerCase() === "b" && activo) {
      tiendaAbierta = !tiendaAbierta;
      tiendaCS.style.display = tiendaAbierta ? "flex" : "none";
      if (tiendaAbierta) { try { document.exitPointerLock(); } catch (err) {} }
      else { try { canvasCS.requestPointerLock(); } catch (err) {} }
    }
  });
  document.addEventListener("keyup", (e) => teclas[e.key.toLowerCase()] = false);

  document.addEventListener("mousemove", (e) => {
    if (!activo || tiendaAbierta) return;
    const movX = document.pointerLockElement === canvasCS ? e.movementX : e.movementX * 0.6;
    const rot = movX * 0.003, odX = dirX, opX = planeX;
    dirX = dirX * Math.cos(rot) - dirY * Math.sin(rot);
    dirY = odX * Math.sin(rot) + dirY * Math.cos(rot);
    planeX = planeX * Math.cos(rot) - planeY * Math.sin(rot);
    planeY = opX * Math.sin(rot) + planeY * Math.cos(rot);
  });

  canvasCS.addEventListener("mousedown", () => {
    if (!activo || tiendaAbierta) return;
    if (document.pointerLockElement !== canvasCS) { try { canvasCS.requestPointerLock(); } catch (e) {} }
    retroceso = 24; fogonazo = 4;
    enemigos.sort((a, b) => Math.hypot(a.x - px, a.y - py) - Math.hypot(b.x - px, b.y - py));
    for (let i = 0; i < enemigos.length; i++) {
      const en = enemigos[i], dx = en.x - px, dy = en.y - py, dist = Math.hypot(dx, dy);
      const diff = Math.atan2(Math.sin(Math.atan2(dy, dx) - Math.atan2(dirY, dirX)), Math.cos(Math.atan2(dy, dx) - Math.atan2(dirY, dirX)));
      if (Math.abs(diff) < 0.22 / Math.max(0.6, dist * 0.35)) {
        en.hp -= armas[arma].d;
        if (en.hp <= 0) { enemigos.splice(i, 1); kills++; dinero += 350; hud(); spawn(); if (enemigos.length < 3) spawn(); }
        break;
      }
    }
  });

  function loop() {
    if (!activo) return;
    if (!tiendaAbierta) {
      const v = 0.045; let m = false;
      if (teclas["w"]) { if (!mapa[Math.floor(px + dirX * v)][Math.floor(py)]) px += dirX * v; if (!mapa[Math.floor(px)][Math.floor(py + dirY * v)]) py += dirY * v; m = true; }
      if (teclas["s"]) { if (!mapa[Math.floor(px - dirX * v)][Math.floor(py)]) px -= dirX * v; if (!mapa[Math.floor(px)][Math.floor(py - dirY * v)]) py -= dirY * v; m = true; }
      if (teclas["a"]) { if (!mapa[Math.floor(px + dirY * v)][Math.floor(py)]) px += dirY * v; if (!mapa[Math.floor(px)][Math.floor(py - dirX * v)]) py -= dirX * v; m = true; }
      if (teclas["d"]) { if (!mapa[Math.floor(px - dirY * v)][Math.floor(py)]) px -= dirY * v; if (!mapa[Math.floor(px)][Math.floor(py + dirX * v)]) py += dirX * v; m = true; }
      if (m) anim += 0.16;
    }

    const w = canvasCS.width, h = canvasCS.height;
    const gTecho = ctx.createLinearGradient(0, 0, 0, h / 2); gTecho.addColorStop(0, "#1e293b"); gTecho.addColorStop(1, "#0f172a");
    ctx.fillStyle = gTecho; ctx.fillRect(0, 0, w, h / 2);
    const gSuelo = ctx.createLinearGradient(0, h / 2, 0, h); gSuelo.addColorStop(0, "#334155"); gSuelo.addColorStop(1, "#1e293b");
    ctx.fillStyle = gSuelo; ctx.fillRect(0, h / 2, w, h / 2);

    const zBuf = new Array(w);
    for (let x = 0; x < w; x += 2) {
      const camX = 2 * x / w - 1, rDX = dirX + planeX * camX, rDY = dirY + planeY * camX;
      let mX = Math.floor(px), mY = Math.floor(py), hit = 0, side = 0;
      const dDX = Math.abs(1 / rDX), dDY = Math.abs(1 / rDY);
      let stX = rDX < 0 ? -1 : 1, sDX = rDX < 0 ? (px - mX) * dDX : (mX + 1 - px) * dDX;
      let stY = rDY < 0 ? -1 : 1, sDY = rDY < 0 ? (py - mY) * dDY : (mY + 1 - py) * dDY;
      while (!hit) { if (sDX < sDY) { sDX += dDX; mX += stX; side = 0; } else { sDY += dDY; mY += stY; side = 1; } if (mapa[mX][mY] > 0) hit = mapa[mX][mY]; }
      const dist = side === 0 ? (sDX - dDX) : (sDY - dDY); zBuf[x] = dist; zBuf[x + 1] = dist;
      const wallX = side === 0 ? (py + dist * rDY) : (px + dist * rDX);
      const texX = wallX - Math.floor(wallX);
      const lH = Math.floor(h / dist), dS = Math.max(0, -lH / 2 + h / 2), dE = Math.min(h - 1, lH / 2 + h / 2), s = Math.max(0.25, 1 - dist / 12);

      // Texturas realistas estilo mapa Dust/Nuke
      if (hit === 1) ctx.fillStyle = side ? `rgb(${Math.floor(71*s)},${Math.floor(85*s)},${Math.floor(105*s)})` : `rgb(${Math.floor(100*s)},${Math.floor(116*s)},${Math.floor(139*s)})`;
      else if (hit === 2) ctx.fillStyle = side ? `rgb(${Math.floor(146*s)},${Math.floor(64*s)},${Math.floor(14*s)})` : `rgb(${Math.floor(180*s)},${Math.floor(83*s)},${Math.floor(9*s)})`; // Cajas madera
      else ctx.fillStyle = side ? `rgb(${Math.floor(30*s)},${Math.floor(58*s)},${Math.floor(138*s)})` : `rgb(${Math.floor(37*s)},${Math.floor(99*s)},${Math.floor(235*s)})`; // Contenedor táctico
      ctx.fillRect(x, dS, 2, dE - dS);

      // Juntas y detalles de textura vertical/horizontal
      if (texX < 0.04 || texX > 0.96) { ctx.fillStyle = "rgba(0,0,0,0.45)"; ctx.fillRect(x, dS, 2, dE - dS); }
      if (hit === 2 && Math.abs(texX - 0.5) < 0.03) { ctx.fillStyle = "rgba(0,0,0,0.35)"; ctx.fillRect(x, dS, 2, dE - dS); }
    }

    enemigos.sort((a, b) => Math.hypot(b.x - px, b.y - py) - Math.hypot(a.x - px, a.y - py));
    enemigos.forEach(en => {
      const dx = px - en.x, dy = py - en.y, dist = Math.hypot(dx, dy);
      if (!tiendaAbierta) {
        if (dist > 0.75) { const nx = en.x + (dx / dist) * en.vel, ny = en.y + (dy / dist) * en.vel; if (!mapa[Math.floor(nx)][Math.floor(en.y)]) en.x = nx; if (!mapa[Math.floor(en.x)][Math.floor(ny)]) en.y = ny; }
        else if (en.cd <= 0) { vida -= 12; en.cd = 50; danoFlash = 10; hud(); }
        if (en.cd > 0) en.cd--;
      }
      const spX = en.x - px, spY = en.y - py, inv = 1.0 / (planeX * dirY - dirX * planeY), tX = inv * (dirY * spX - dirX * spY), tY = inv * (-planeY * spX + planeX * spY);
      if (tY > 0.2) {
        const sX = Math.floor((w / 2) * (1 + tX / tY)), spH = Math.abs(Math.floor(h / tY)), spW = spH * 0.52, topY = h / 2 - spH / 2;
        if (sX >= 0 && sX < w && tY < zBuf[sX]) {
          // Cuerpo detallado del enemigo (sombra tóxica con capucha y brazos extendidos)
          ctx.fillStyle = "#1e1b4b"; ctx.fillRect(sX - spW * 0.35, topY + spH * 0.65, spW * 0.25, spH * 0.32); ctx.fillRect(sX + spW * 0.1, topY + spH * 0.65, spW * 0.25, spH * 0.32); // Piernas
          ctx.fillStyle = "#312e81"; ctx.beginPath(); ctx.roundRect(sX - spW * 0.42, topY + spH * 0.24, spW * 0.84, spH * 0.45, 8); ctx.fill(); // Torso
          ctx.fillStyle = "#ef4444"; ctx.fillRect(sX - spW * 0.12, topY + spH * 0.34, spW * 0.24, spH * 0.22); // Núcleo tóxico en el pecho
          ctx.fillStyle = "#0f172a"; ctx.beginPath(); ctx.arc(sX, topY + spH * 0.14, spW * 0.26, 0, Math.PI * 2); ctx.fill(); // Capucha
          ctx.fillStyle = "#ef4444"; ctx.fillRect(sX - spW * 0.13, topY + spH * 0.12, spW * 0.08, spW * 0.05); ctx.fillRect(sX + spW * 0.05, topY + spH * 0.12, spW * 0.08, spW * 0.05); // Ojos rojos
          // Etiqueta y barra de vida
          ctx.fillStyle = "rgba(0,0,0,0.75)"; ctx.fillRect(sX - spW * 0.45, topY - 18, spW * 0.9, 7);
          ctx.fillStyle = "#22c55e"; ctx.fillRect(sX - spW * 0.45, topY - 18, (spW * 0.9) * (en.hp / 100), 7);
          ctx.fillStyle = "#facc15"; ctx.font = `bold ${Math.max(11, Math.floor(spW * 0.19))}px sans-serif`; ctx.textAlign = "center"; ctx.fillText(en.n, sX, topY - 24);
        }
      }
    });

    // Manos con guantes tácticos y arma realista estilo Counter-Strike
    const info = armas[arma], ax = w * 0.62 + Math.cos(anim) * 9, ay = h - info.l + Math.abs(Math.sin(anim)) * 9 + retroceso;
    ctx.fillStyle = "#090d16"; ctx.fillRect(ax - 25, ay + 65, 55, 110); ctx.fillRect(ax + 45, ay + 75, 55, 110); // Guantes tácticos
    ctx.fillStyle = "#1e293b"; ctx.fillRect(ax + 18, ay - 22, 14, 30); // Silenciador / cañón
    ctx.fillStyle = "#334155"; ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(ax + 5, ay + 120); ctx.lineTo(ax + 14, ay); ctx.lineTo(ax + 36, ay); ctx.lineTo(ax + 52, ay + 120); ctx.closePath(); ctx.fill(); ctx.stroke(); // Cuerpo del rifle
    ctx.fillStyle = "#020617"; ctx.fillRect(ax + 18, ay + 22, 14, 24); ctx.fillStyle = info.c; ctx.fillRect(ax + 23, ay + 28, 4, 10); // Mira punto rojo
    if (fogonazo > 0) { ctx.fillStyle = "rgba(253,224,71,0.9)"; ctx.beginPath(); ctx.arc(ax + 25, ay - 26, 28, 0, Math.PI * 2); ctx.fill(); fogonazo--; }
    if (retroceso > 0) retroceso *= 0.72;

    // Radar estilo Counter-Strike arriba a la izquierda
    ctx.fillStyle = "rgba(15,23,42,0.85)"; ctx.beginPath(); ctx.arc(62, 62, 48, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#22c55e"; ctx.beginPath(); ctx.arc(62, 62, 3.5, 0, Math.PI * 2); ctx.fill();
    enemigos.forEach(en => { const rx = 62 + (en.x - px) * 5, ry = 62 + (en.y - py) * 5; if (Math.hypot(rx - 62, ry - 62) < 42) { ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(rx, ry, 3, 0, Math.PI * 2); ctx.fill(); } });

    // Mira dinámica verde CS
    const gap = 6 + retroceso * 0.5; ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(w / 2 - gap - 10, h / 2); ctx.lineTo(w / 2 - gap, h / 2); ctx.moveTo(w / 2 + gap, h / 2); ctx.lineTo(w / 2 + gap + 10, h / 2);
    ctx.moveTo(w / 2, h / 2 - gap - 10); ctx.lineTo(w / 2, h / 2 - gap); ctx.moveTo(w / 2, h / 2 + gap); ctx.lineTo(w / 2, h / 2 + gap + 10); ctx.stroke();

    if (danoFlash > 0) { ctx.fillStyle = `rgba(239,68,68,${danoFlash * 0.04})`; ctx.fillRect(0, 0, w, h); danoFlash--; }
    if (vida <= 0) { activo = false; try { document.exitPointerLock(); } catch (e) {} ovCS.style.display = "flex"; document.getElementById("titulo-cs").textContent = "Misión Fallida"; document.getElementById("texto-cs").textContent = `Eliminaste ${kills} amenazas.`; btnCS.textContent = "Jugar de Nuevo"; return; }
    requestAnimationFrame(loop);
  }
}
