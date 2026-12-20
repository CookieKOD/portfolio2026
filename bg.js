/* ============================================================
   Fond interactif Three.js : un nuage de points reliés (clin
   d'œil aux projets "agents" / "réseau") qui dérive doucement et
   réagit à la position du curseur. Dégradation silencieuse :
   si Three.js ne charge pas (CDN bloqué hors-ligne, etc.) ou si
   la personne a demandé moins d'animations, le site continue de
   fonctionner normalement sans cet effet.
   ============================================================ */
(function () {
  try {
    if (typeof THREE === "undefined") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / Math.max(window.innerHeight, 1), 0.1, 100);
    camera.position.z = 13;

    const isDark = () => document.documentElement.getAttribute("data-theme") === "dark";
    const themeColor = () => (isDark() ? 0x39c9a1 : 0x0f6b63);
    const themeOpacity = (base) => (isDark() ? base : base * 1.35);

    const COUNT = 130;
    const positions = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
    }
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({ color: themeColor(), size: 0.07, transparent: true, opacity: themeOpacity(0.6) });
    const points = new THREE.Points(pointsGeo, pointsMat);
    scene.add(points);

    // Faint connecting lines between points that happen to be close,
    // computed once (the cloud doesn't restructure itself at runtime).
    const linePositions = [];
    const MAX_DIST = 3.4, MAX_LINES = 200;
    let drawn = 0;
    outer:
    for (let a = 0; a < COUNT; a++) {
      for (let b = a + 1; b < COUNT; b++) {
        const dx = positions[a * 3] - positions[b * 3];
        const dy = positions[a * 3 + 1] - positions[b * 3 + 1];
        const dz = positions[a * 3 + 2] - positions[b * 3 + 2];
        if (Math.sqrt(dx * dx + dy * dy + dz * dz) < MAX_DIST) {
          linePositions.push(
            positions[a * 3], positions[a * 3 + 1], positions[a * 3 + 2],
            positions[b * 3], positions[b * 3 + 1], positions[b * 3 + 2]
          );
          if (++drawn >= MAX_LINES) break outer;
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(linePositions), 3));
    const lineMat = new THREE.LineBasicMaterial({ color: themeColor(), transparent: true, opacity: themeOpacity(0.14) });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    function syncTheme() {
      const c = themeColor();
      pointsMat.color.setHex(c);
      lineMat.color.setHex(c);
      pointsMat.opacity = themeOpacity(0.6);
      lineMat.opacity = themeOpacity(0.14);
    }
    // Réagit au bouton de bascule clair/sombre dans l'en-tête, et par
    // sécurité à un changement de préférence système en cours de session.
    window.addEventListener("portfolio:theme", syncTheme);
    const sysMql = window.matchMedia("(prefers-color-scheme: dark)");
    if (sysMql.addEventListener) sysMql.addEventListener("change", syncTheme);

    let mouseX = 0, mouseY = 0;
    window.addEventListener("pointermove", (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });

    function resize() {
      const w = window.innerWidth, h = Math.max(window.innerHeight, 1);
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    window.addEventListener("resize", resize);
    resize();

    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      scene.rotation.y = t * 0.015;
      camera.position.x += (mouseX * 1.2 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 0.8 - camera.position.y) * 0.02;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    }
    animate();
  } catch (e) {
    // Three.js missing, WebGL unavailable, or any other runtime issue:
    // fail silently, the rest of the page is unaffected.
  }
})();
