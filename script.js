(() => {
  "use strict";

  const CONFIG = Object.freeze({
    totalHideouts: 15,
    falseHideouts: 6,
    maxAttempts: 4,
    stateTransitionMs: 1600,
    celebrationMs: 3400,
    rainDrops: 230,
    grassBlades: 640,
    flowers: 62,
    stars: 96,
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches && new URLSearchParams(location.search).get("demo") !== "1"
  });

  const STATE_NAMES = ["DÍA", "TARDE", "ATARDECER", "NOCHE", "LLUVIA"];

  const MEME_MESSAGES = Object.freeze([
    {
      category: "gamer",
      tag: "ÁREA GAMER",
      title: "¡YOMMMMMMM! (乛-乛)",
      text: "Esa cara me dice que vienes a buscar Robux gratis… pero este regalo tiene 0% Robux y 100% amor. ¡Se intentó! ¯\_(ツ)_/¯  "
    },
    {
      category: "gamer",
      tag: "ALERTA SKIBIDI",
      title: "¡Te caché!",
      text: "Alguien estaba buscando un refri lleno de dulces o una tarjeta de Robux. Aquí sólo apareció una pista bromista."
    },
    {
      category: "gamer",
      tag: "POV: REGALO SALVAJE",
      title: "Apareció una pista",
      text: "No te dio superpoderes ni Robux  웃+유=❤ , pero sí desbloqueaste un abrazo virtual. TU: (乛-乛) "
    },
    {
      category: "gamer",
      tag: "NIVEL DE TERNURA",
      title: "¡Más de 9000!",
      text: "Por eso te ganaste este detalle interactivo… aunque sé que también aceptarías Robux. ¡No mientas!  TU: 凸(¬‿¬)凸"
    },
    {
      category: "spider",
      tag: "SAGA DE LA ARAÑA-NANA",
      title: "¡YOOOOOO, MIRAAAAA!",
      text: "Una araña. ¡No la mates! Es tu nana disfrazada, vigilando que te portes bien."
    },
    {
      category: "spider",
      tag: "UNBOXING DE ARAÑA",
      title: "¡No la pises!",
      text: "Es la jefa de seguridad de este regalo digital y también tu nana. Salúdala: «Hola, nana»."
    },
    {
      category: "spider",
      tag: "MULTIVERSO DE LAS NANAS",
      title: "Nueva nana desbloqueada",
      text: "Esa araña no viene a morderte; viene a comprobar si ya hiciste la tarea.",
      // "     ▔▔▔▔▔╲":
      // "▕▕╮╭┻┻╮╭┻┻╮╭▕╮╲":
      // "▕▕╯┃╭╮┃┃╭╮┃╰▕╯╭":
      // "▕▕╭┻┻┻┛┗┻┻┛  ▕ ╰":
      // "▕▕╰━━━┓┈┈┈╭╮▕╭╮",
      // "▕▕╭╮╰┳┳┳┳╯╰╯▕╰╯",
      // "▕▕╰╯┈┗┛┗┛┈╭╮▕╮┈",
    },
    {
      category: "tacos",
      tag: "MISIÓN ULTRA SECRETA",
      title: "Código: tacos",
      text: "Ve con tu mamá y pregúntale: «¿Ya fuiste por los tacos?». Si dice que no, lloramos juntos. Jajaja."
    },
    {
      category: "tacos",
      tag: "SE BUSCA",
      title: "Tacos al pastor de urgencia",
      text: "Pregúntale a tu mamá si ya los compró o si activamos el plan de emergencia."
    },
    {
      category: "tacos",
      tag: "PREGUNTA SERIA",
      title: "¿Hay tacos o baile?",
      text: "¿El menú de hoy incluye tacos o tendremos que inventar un baile para convencerla?  "
    },
    {
      category: "concrete",
      tag: "MINISTERIO DEL CONCRETO",
      title: "Interrupción por obras",
      text: "Dile a la Yessy: «¿Ya echaron el concreto hidráulico en tu calle o vas a necesitar lancha?».(*ᴗ͈ˬᴗ͈)ꕤ*.ﾟ"
    },
    {
      category: "concrete",
      tag: "CHISME DEL MOMENTO",
      title: "Auditoría para la Yessy",
      text: " ‿︵‿︵‿︵‿ヽ(°□° )ノ︵‿︵‿︵‿︵ Urge saber si ya pavimentaron su calle o si todavía parece zona de guerra. Jajaja."
    },
    {
      category: "concrete",
      tag: "PREGUNTA MISTERIOSA",
      title: "Modo terreno de Roblox",
      text: "¿La calle de la Yessy ya tiene concreto hidráulico? ¡Dile que me avise!( ˘ ³˘)♥"
    },
    {
      category: "mix",
      tag: "MIX RANDOM",
      title: "Bro…",
      text: "Estabas muy tranquila y de pronto investigas tacos, arañas-nana y pavimento. Así es la vida digital."
    },
    {
      category: "mix",
      tag: "ES CINE",
      title: "Regalo más random desbloqueado  ʕ•̫͡•ʕ•̫͡•ʔ•̫͡•ʔ•̫͡•ʕ•̫͡•ʔ•̫͡•ʕ•̫͡•ʕ•̫͡•ʔ•̫͡•ʔ•̫͡•",
      text: "Incluye una araña-nana, antojo de tacos y una auditoría de concreto hidráulico."
    }
  ]);

  const EMPTY_MESSAGES = Object.freeze([
    { category: "empty", tag: "MARIPOSA INVESTIGADORA", title: "Pasó volando por aquí", text: "No encontró el mensaje, pero dice que vas muy bien. ¡Sigue explorando!" },
    { category: "empty", tag: "FLOR CONFIDENTE", title: "La flor dijo: «¡Casi!»", text: "Este rinconcito estaba vacío. El jardín todavía guarda el secreto." },
    { category: "empty", tag: "TRADUCCIÓN DE RANITA", title: "Croac, croac", text: "Eso significa: «Aquí no, pero prueba en otro lugar». Según ella." },
    { category: "empty", tag: "PATO GAMER", title: "Cuac, cuac", text: "Un patito revisó este lugar antes que tú. No había mensaje… ni Robux." },
    { category: "empty", tag: "HOJA SOSPECHOSA", title: "Era inocente", text: "Parecía saber algo, pero sólo estaba posando para la foto." },
    { category: "empty", tag: "NUBE DORMILONA", title: "Se hizo la dormida", text: "No tiene el mensaje. Dice que estaba soñando con tacos." }
  ]);


  const BUBBLES = [
    "¡Ayyy, casi!",
    ":¨ ·.· ¨:",
    "⠀ `· . ୨୧⠀",
    "¡Busca otra vez!",
    "El jardín cambió de color.",
    "La ranita dice: «vas muy bien».",
    "Esa pista era muy dramática.",
    "Casi, casi…"
  ];

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeOutBack = t => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };
  const random = (min = 0, max = 1) => min + Math.random() * (max - min);
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const wait = ms => new Promise(resolve => window.setTimeout(resolve, ms));

  class SceneEngine {
    constructor(canvas, stage, debugCallback) {
      this.canvas = canvas;
      this.stage = stage;
      this.ctx = canvas.getContext("2d", { alpha: false });
      this.debugCallback = debugCallback;
      this.width = 1;
      this.height = 1;
      this.dpr = 1;
      this.running = false;
      this.lastTime = 0;
      this.elapsed = 0;
      this.worldStart = performance.now();
      this.phase = 0;
      this.phaseStart = 0;
      this.phaseTarget = 0;
      this.phaseStartedAt = 0;
      this.phaseDuration = CONFIG.stateTransitionMs;
      this.rain = 0;
      this.rainTarget = 0;
      this.wind = 0.24;
      this.celebration = 0;
      this.celebrationStartedAt = 0;
      this.celebrationDuration = CONFIG.celebrationMs;
      this.animalReaction = "idle";
      this.animalReactionUntil = 0;
      this.frameCounter = 0;
      this.fps = 0;
      this.fpsStartedAt = performance.now();
      this.visibleStars = 0;
      this.splashes = [];
      this.sparkles = [];
      this.celebrationPetals = [];
      this.initWorld();
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(this.stage);
      this.resize();
    }

    initWorld() {
      this.stars = Array.from({ length: CONFIG.stars }, (_, index) => ({
        x: random(),
        y: random(0.03, 0.56),
        size: random(0.8, 2.5),
        phase: random(0, Math.PI * 2),
        threshold: index / CONFIG.stars + random(-0.08, 0.08)
      }));

      this.clouds = Array.from({ length: 11 }, (_, index) => {
        const layer = index % 3;
        return {
          layer,
          x: random(-0.2, 1.2),
          y: random(0.08, layer === 2 ? 0.36 : 0.31),
          scale: random(0.65, 1.25) * (0.78 + layer * 0.18),
          speed: random(0.004, 0.009) * (0.75 + layer * 0.55),
          phase: random(0, Math.PI * 2),
          lumps: Array.from({ length: 5 }, () => ({
            dx: random(-0.46, 0.46),
            dy: random(-0.18, 0.12),
            r: random(0.22, 0.42)
          }))
        };
      });

      this.grass = Array.from({ length: CONFIG.grassBlades }, (_, index) => {
        const layer = index % 3;
        return {
          layer,
          x: random(),
          offset: random(-0.02, 0.02),
          height: random(12, 34) * (0.72 + layer * 0.28),
          width: random(0.7, 1.6) * (0.82 + layer * 0.2),
          phase: random(0, Math.PI * 2)
        };
      });

      this.flowers = Array.from({ length: CONFIG.flowers }, (_, index) => {
        const depth = index % 3;
        const palette = [338, 15, 47, 286, 208, 359];
        return {
          depth,
          x: random(0.015, 0.985),
          y: random(0.695 + depth * 0.06, 0.8 + depth * 0.075),
          scale: random(0.62, 1.15) * (0.72 + depth * 0.22),
          delay: random(0, 2700),
          duration: random(1600, 2700),
          hue: pick(palette) + random(-8, 8),
          petals: Math.floor(random(5, 9)),
          phase: random(0, Math.PI * 2),
          lean: random(-0.16, 0.16),
          height: random(34, 72)
        };
      }).sort((a, b) => a.depth - b.depth || a.y - b.y);

      this.rainDrops = Array.from({ length: CONFIG.rainDrops }, () => ({
        x: random(),
        y: random(-1, 1),
        speed: random(0.58, 1.25),
        length: random(12, 29),
        depth: random(0.35, 1),
        seed: random()
      }));

      this.petals = Array.from({ length: 34 }, () => ({
        x: random(),
        y: random(-1, 1),
        speed: random(0.012, 0.032),
        drift: random(0.02, 0.075),
        size: random(2.5, 6),
        phase: random(0, Math.PI * 2),
        hue: random(325, 355)
      }));

      this.butterflies = Array.from({ length: 8 }, (_, index) => ({
        x: random(),
        y: random(0.3, 0.68),
        speed: random(0.018, 0.04),
        phase: random(0, Math.PI * 2),
        size: random(0.7, 1.15),
        hue: [36, 324, 208, 270][index % 4]
      }));

      this.frogs = [
        { x: 0.2, y: 0.785, scale: 0.78, phase: random(0, 10), color: "#67bd69" },
        { x: 0.74, y: 0.77, scale: 0.68, phase: random(0, 10), color: "#79c772" },
        { x: 0.48, y: 0.86, scale: 0.54, phase: random(0, 10), color: "#5aac62" }
      ];
    }

    resize() {
      const rect = this.stage.getBoundingClientRect();
      this.width = Math.max(320, Math.floor(rect.width));
      this.height = Math.max(420, Math.floor(rect.height));
      this.dpr = clamp(window.devicePixelRatio || 1, 1, 2);
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.canvas.style.width = `${this.width}px`;
      this.canvas.style.height = `${this.height}px`;
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    }

    start() {
      if (this.running) return;
      this.running = true;
      this.lastTime = performance.now();
      requestAnimationFrame(time => this.loop(time));
    }

    stop() {
      this.running = false;
    }

    setPhase(nextPhase, duration = CONFIG.stateTransitionMs) {
      const target = clamp(nextPhase, 0, 4);
      this.phaseStart = this.phase;
      this.phaseTarget = target;
      this.phaseStartedAt = performance.now();
      this.phaseDuration = CONFIG.reducedMotion ? 80 : duration;
      if (target === 4) {
        this.rainTarget = 1;
      }
      if (target < 4) {
        this.rainTarget = 0;
      }
    }

    reset() {
      this.setPhase(0, 1900);
      this.rainTarget = 0;
      this.celebration = 0;
      this.worldStart = performance.now();
      this.animalReaction = "reset";
      this.animalReactionUntil = performance.now() + 1800;
      this.splashes.length = 0;
      this.sparkles.length = 0;
      this.celebrationPetals.length = 0;
    }

    reactAnimals(type) {
      this.animalReaction = type;
      this.animalReactionUntil = performance.now() + (type === "celebrate" ? 3800 : 1500);
    }

    celebrate() {
      this.celebrationStartedAt = performance.now();
      this.celebration = 0.001;
      this.rainTarget = 0;
      this.setPhase(0, CONFIG.celebrationMs);
      this.reactAnimals("celebrate");
      this.spawnCelebrationParticles(150, 72);
    }

    replayCelebration() {
      this.celebrationStartedAt = performance.now();
      this.celebration = 0.001;
      this.reactAnimals("celebrate");
      this.spawnCelebrationParticles(120, 58);
    }

    spawnCelebrationParticles(petalsCount, sparklesCount) {
      for (let i = 0; i < petalsCount; i += 1) {
        this.celebrationPetals.push({
          x: random(),
          y: random(-0.4, 0.35),
          vx: random(-0.06, 0.06),
          vy: random(0.05, 0.16),
          size: random(3, 8),
          rotation: random(0, Math.PI * 2),
          vr: random(-4, 4),
          hue: random(320, 360),
          life: random(4, 7)
        });
      }
      for (let i = 0; i < sparklesCount; i += 1) {
        this.sparkles.push({
          x: random(0.12, 0.88),
          y: random(0.18, 0.83),
          size: random(2, 7),
          phase: random(0, Math.PI * 2),
          life: random(2.4, 4.2)
        });
      }
    }

    loop(now) {
      if (!this.running) return;
      const dt = Math.min(0.05, (now - this.lastTime) / 1000 || 0);
      this.lastTime = now;
      this.elapsed += dt;
      this.update(now, dt);
      this.render(now / 1000);
      this.frameCounter += 1;
      if (now - this.fpsStartedAt >= 1000) {
        this.fps = Math.round((this.frameCounter * 1000) / (now - this.fpsStartedAt));
        this.frameCounter = 0;
        this.fpsStartedAt = now;
      }
      if (this.debugCallback && this.frameCounter % 10 === 0) {
        this.debugCallback(this.getDebugState());
      }
      requestAnimationFrame(time => this.loop(time));
    }

    update(now, dt) {
      const transitionT = clamp((now - this.phaseStartedAt) / this.phaseDuration, 0, 1);
      this.phase = lerp(this.phaseStart, this.phaseTarget, easeInOut(transitionT));
      this.rain += (this.rainTarget - this.rain) * Math.min(1, dt * 5.5);
      this.wind = 0.22 + this.phase * 0.08 + this.rain * 0.48 + Math.sin(this.elapsed * 0.34) * 0.08;
      this.stage.style.setProperty("--object-brightness", (1 - this.phase * 0.09 + Math.sin(this.celebration * Math.PI) * 0.12).toFixed(3));
      this.stage.style.setProperty("--object-saturation", (1 - this.phase * 0.055 + Math.sin(this.celebration * Math.PI) * 0.16).toFixed(3));
      this.stage.style.setProperty("--object-contrast", (1 + this.phase * 0.025).toFixed(3));

      if (this.celebration > 0) {
        this.celebration = clamp((now - this.celebrationStartedAt) / this.celebrationDuration, 0, 1);
        if (this.celebration >= 1 && now - this.celebrationStartedAt > this.celebrationDuration + 500) {
          this.celebration = 0;
        }
      }

      const stormSpeed = 1 + this.rain * 2.8;
      this.clouds.forEach(cloud => {
        cloud.x += cloud.speed * stormSpeed * dt;
        if (cloud.x > 1.35) cloud.x = -0.35;
      });

      this.petals.forEach(petal => {
        petal.y += petal.speed * dt * (1 + this.wind);
        petal.x += Math.sin(this.elapsed * 1.6 + petal.phase) * petal.drift * dt;
        if (petal.y > 1.08) {
          petal.y = random(-0.3, -0.04);
          petal.x = random();
        }
        if (petal.x < -0.1) petal.x = 1.1;
        if (petal.x > 1.1) petal.x = -0.1;
      });

      this.butterflies.forEach(butterfly => {
        butterfly.x += butterfly.speed * dt * (1 + this.celebration * 2);
        if (butterfly.x > 1.18) {
          butterfly.x = -0.18;
          butterfly.y = random(0.26, 0.68);
        }
      });

      this.celebrationPetals.forEach(petal => {
        petal.life -= dt;
        petal.x += petal.vx * dt + Math.sin(this.elapsed * 2 + petal.rotation) * 0.012 * dt;
        petal.y += petal.vy * dt;
        petal.rotation += petal.vr * dt;
      });
      this.celebrationPetals = this.celebrationPetals.filter(petal => petal.life > 0 && petal.y < 1.15);

      this.sparkles.forEach(sparkle => {
        sparkle.life -= dt;
        sparkle.y -= 0.008 * dt;
      });
      this.sparkles = this.sparkles.filter(sparkle => sparkle.life > 0);

      this.splashes.forEach(splash => {
        splash.life -= dt * 2.6;
        splash.radius += dt * 22;
      });
      this.splashes = this.splashes.filter(splash => splash.life > 0);
    }

    getDebugState() {
      const stateIndex = clamp(Math.round(this.phase), 0, 4);
      const sun = this.getSunPosition();
      const moon = this.getMoonPosition();
      return {
        state: STATE_NAMES[stateIndex],
        darkness: (this.phase / 4).toFixed(2),
        rain: this.rain > 0.12,
        sun: sun.alpha > 0.05,
        moon: moon.alpha > 0.05,
        stars: this.visibleStars,
        fps: this.fps
      };
    }

    render(time) {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      this.drawSky(ctx, w, h);
      this.drawStars(ctx, w, h, time);
      this.drawCelestialBodies(ctx, w, h);
      this.drawClouds(ctx, w, h, time);
      this.drawHills(ctx, w, h);
      this.drawDistantFlowers(ctx, w, h, time);
      this.drawGrass(ctx, w, h, time, 0);
      this.drawGrass(ctx, w, h, time, 1);
      this.drawFrogs(ctx, w, h, time);
      this.drawFlowers(ctx, w, h, time, 1);
      this.drawButterflies(ctx, w, h, time);
      this.drawPetals(ctx, w, h, time);
      this.drawGrass(ctx, w, h, time, 2);
      this.drawFlowers(ctx, w, h, time, 2);
      this.drawCelebration(ctx, w, h, time);
      this.drawRain(ctx, w, h, time);
      this.drawAtmosphere(ctx, w, h);
    }

    drawSky(ctx, w, h) {
      const p = this.phase;
      const stops = [
        ["#78cdf5", "#d9f4ff"],
        ["#88c9e8", "#f6d6a4"],
        ["#6c83bd", "#f29a78"],
        ["#273a75", "#75527d"],
        ["#111a3b", "#303059"]
      ];
      const low = Math.floor(p);
      const high = Math.min(4, Math.ceil(p));
      const t = p - low;
      const top = this.mixColor(stops[low][0], stops[high][0], t);
      const bottom = this.mixColor(stops[low][1], stops[high][1], t);
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, top);
      gradient.addColorStop(0.68, bottom);
      gradient.addColorStop(1, this.mixColor(bottom, "#6aa463", 0.3));
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      const warm = clamp(1 - Math.abs(p - 1.8) / 1.4, 0, 1);
      if (warm > 0) {
        const glow = ctx.createRadialGradient(w * 0.66, h * 0.58, 0, w * 0.66, h * 0.58, w * 0.55);
        glow.addColorStop(0, `rgba(255,178,105,${0.35 * warm})`);
        glow.addColorStop(1, "rgba(255,160,100,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
      }
    }

    mixColor(a, b, amount) {
      const parse = color => color.match(/\w\w/g).map(value => parseInt(value, 16));
      const ca = parse(a);
      const cb = parse(b);
      const channel = index => Math.round(lerp(ca[index], cb[index], amount)).toString(16).padStart(2, "0");
      return `#${channel(0)}${channel(1)}${channel(2)}`;
    }

    drawStars(ctx, w, h, time) {
      const base = clamp((this.phase - 2.35) / 1.15, 0, 1);
      if (base <= 0) {
        this.visibleStars = 0;
        return;
      }
      let count = 0;
      this.stars.forEach((star, index) => {
        const appear = clamp((base - star.threshold * 0.72) * 3.2, 0, 1);
        if (appear <= 0) return;
        count += 1;
        const twinkle = 0.55 + 0.45 * Math.sin(time * (1.4 + index % 5 * 0.18) + star.phase);
        const alpha = appear * twinkle;
        const x = star.x * w;
        const y = star.y * h;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(time * 0.08 + star.phase);
        ctx.fillStyle = `rgba(255,248,205,${alpha})`;
        ctx.beginPath();
        const r = star.size;
        ctx.moveTo(0, -r * 2);
        ctx.lineTo(r * 0.55, -r * 0.55);
        ctx.lineTo(r * 2, 0);
        ctx.lineTo(r * 0.55, r * 0.55);
        ctx.lineTo(0, r * 2);
        ctx.lineTo(-r * 0.55, r * 0.55);
        ctx.lineTo(-r * 2, 0);
        ctx.lineTo(-r * 0.55, -r * 0.55);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
      this.visibleStars = count;

      if (base > 0.55) {
        const cycle = (time % 11);
        if (cycle > 8.7 && cycle < 9.55) {
          const t = (cycle - 8.7) / 0.85;
          const x = lerp(w * 0.12, w * 0.48, t);
          const y = lerp(h * 0.16, h * 0.34, t);
          const grad = ctx.createLinearGradient(x - 70, y - 35, x, y);
          grad.addColorStop(0, "rgba(255,255,255,0)");
          grad.addColorStop(1, `rgba(255,250,220,${Math.sin(t * Math.PI) * base})`);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x - 70, y - 35);
          ctx.lineTo(x, y);
          ctx.stroke();
        }
      }
    }

    getSunPosition() {
      const p = this.phase;
      const t = clamp(p / 3.2, 0, 1);
      const x = lerp(0.73, 0.14, t);
      const arc = Math.sin(t * Math.PI);
      const y = 0.15 + t * 0.55 - arc * 0.05;
      const alpha = clamp((3.15 - p) / 0.65, 0, 1);
      return { x, y, alpha };
    }

    getMoonPosition() {
      const rise = clamp((this.phase - 2.35) / 1.45, 0, 1);
      return {
        x: lerp(0.78, 0.71, rise),
        y: lerp(0.78, 0.18, 1 - Math.pow(1 - rise, 3)),
        alpha: rise
      };
    }

    drawCelestialBodies(ctx, w, h) {
      const sun = this.getSunPosition();
      if (sun.alpha > 0) {
        const x = sun.x * w;
        const y = sun.y * h;
        const r = Math.max(24, Math.min(w, h) * 0.055);
        const halo = ctx.createRadialGradient(x, y, 0, x, y, r * 3.4);
        halo.addColorStop(0, `rgba(255,245,152,${0.95 * sun.alpha})`);
        halo.addColorStop(0.35, `rgba(255,204,73,${0.45 * sun.alpha})`);
        halo.addColorStop(1, "rgba(255,196,80,0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(x, y, r * 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255,222,78,${sun.alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `rgba(255,243,162,${0.55 * sun.alpha})`;
        ctx.lineWidth = 3;
        for (let i = 0; i < 12; i += 1) {
          const angle = (i / 12) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(x + Math.cos(angle) * r * 1.35, y + Math.sin(angle) * r * 1.35);
          ctx.lineTo(x + Math.cos(angle) * r * 1.72, y + Math.sin(angle) * r * 1.72);
          ctx.stroke();
        }
      }

      const moon = this.getMoonPosition();
      if (moon.alpha > 0) {
        const x = moon.x * w;
        const y = moon.y * h;
        const r = Math.max(21, Math.min(w, h) * 0.045);
        const halo = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 3.1);
        halo.addColorStop(0, `rgba(224,236,255,${0.65 * moon.alpha})`);
        halo.addColorStop(1, "rgba(200,220,255,0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(x, y, r * 3.1, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.globalAlpha = moon.alpha;
        ctx.fillStyle = "#f5f0d9";
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#cdd5d4";
        ctx.globalAlpha = moon.alpha * 0.26;
        ctx.beginPath();
        ctx.arc(x - r * 0.28, y - r * 0.2, r * 0.18, 0, Math.PI * 2);
        ctx.arc(x + r * 0.23, y + r * 0.16, r * 0.12, 0, Math.PI * 2);
        ctx.arc(x + r * 0.12, y - r * 0.34, r * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    drawClouds(ctx, w, h, time) {
      this.clouds
        .slice()
        .sort((a, b) => a.layer - b.layer)
        .forEach((cloud, index) => {
          const baseY = cloud.y * h;
          const stormCluster = this.rain * (0.5 - Math.abs(cloud.x - 0.5)) * 0.15 * w;
          const x = cloud.x * w + stormCluster;
          const deform = 1 + Math.sin(time * 0.55 + cloud.phase) * 0.035;
          const scale = cloud.scale * (0.55 + w / 1300) * (1 + this.rain * 0.13);
          const alpha = (0.42 + cloud.layer * 0.16) * (0.92 + Math.sin(time * 0.27 + cloud.phase) * 0.08);
          const dark = clamp(this.phase / 4 + this.rain * 0.35, 0, 1);
          const baseColor = this.mixColor("#f9fdff", "#3d4868", dark);
          const shadowColor = this.mixColor("#c8dbe8", "#1f2948", dark);

          ctx.save();
          ctx.translate(x, baseY + Math.sin(time * 0.34 + cloud.phase) * 3);
          ctx.scale(scale * deform, scale / deform);
          ctx.globalAlpha = alpha;
          const width = 115;
          const height = 52;
          const shadow = ctx.createLinearGradient(0, -height / 2, 0, height / 2);
          shadow.addColorStop(0, baseColor);
          shadow.addColorStop(1, shadowColor);
          ctx.fillStyle = shadow;
          ctx.beginPath();
          ctx.ellipse(0, 8, width * 0.52, height * 0.36, 0, 0, Math.PI * 2);
          cloud.lumps.forEach(lump => {
            ctx.moveTo(lump.dx * width + lump.r * height, lump.dy * height);
            ctx.arc(lump.dx * width, lump.dy * height, lump.r * height, 0, Math.PI * 2);
          });
          ctx.fill();

          ctx.globalAlpha = alpha * (1 - dark * 0.45);
          const highlight = ctx.createLinearGradient(0, -35, 0, 10);
          highlight.addColorStop(0, "rgba(255,255,255,.88)");
          highlight.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = highlight;
          ctx.beginPath();
          ctx.ellipse(-15, -10, 43, 15, -.1, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
    }

    drawHills(ctx, w, h) {
      const p = this.phase / 4;
      const celebrationBoost = this.celebration > 0 ? Math.sin(Math.min(1, this.celebration) * Math.PI) * 0.08 : 0;

      const farColor = this.mixColor("#7fc879", "#344f57", clamp(p * 1.05 - celebrationBoost, 0, 1));
      ctx.fillStyle = farColor;
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h * 0.64);
      ctx.bezierCurveTo(w * 0.18, h * 0.5, w * 0.35, h * 0.55, w * 0.54, h * 0.66);
      ctx.bezierCurveTo(w * 0.72, h * 0.52, w * 0.88, h * 0.51, w, h * 0.62);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      const nearColor = this.mixColor("#4ca968", "#243f42", clamp(p * 1.08 - celebrationBoost, 0, 1));
      ctx.fillStyle = nearColor;
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h * 0.76);
      ctx.bezierCurveTo(w * 0.2, h * 0.64, w * 0.39, h * 0.7, w * 0.56, h * 0.79);
      ctx.bezierCurveTo(w * 0.72, h * 0.68, w * 0.87, h * 0.66, w, h * 0.73);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      const moon = this.getMoonPosition();
      if (moon.alpha > 0.15) {
        const glow = ctx.createLinearGradient(0, h * 0.62, 0, h);
        glow.addColorStop(0, `rgba(180,213,226,${moon.alpha * 0.12})`);
        glow.addColorStop(1, "rgba(180,213,226,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, h * 0.58, w, h * 0.42);
      }
    }

    flowerGrowth(flower, nowMs) {
      if (this.phase > 3.75 && this.rain > 0.7) return 1;
      const age = nowMs - this.worldStart - flower.delay;
      return clamp(age / flower.duration, 0, 1);
    }

    drawDistantFlowers(ctx, w, h, time) {
      this.drawFlowers(ctx, w, h, time, 0);
    }

    drawFlowers(ctx, w, h, time, depth) {
      const nowMs = performance.now();
      this.flowers.filter(flower => flower.depth === depth).forEach((flower, index) => {
        const growth = this.flowerGrowth(flower, nowMs);
        if (growth <= 0) return;

        const x = flower.x * w;
        const groundY = flower.y * h;
        const height = flower.height * flower.scale;
        const stemStage = clamp(growth / 0.36, 0, 1);
        const leafStage = clamp((growth - 0.2) / 0.34, 0, 1);
        const budStage = clamp((growth - 0.43) / 0.24, 0, 1);
        const petalStage = clamp((growth - 0.62) / 0.38, 0, 1);
        const depthMotion = [0.34, 0.68, 1][depth];
        const wave = Math.sin(time * 1.25 + flower.phase + flower.x * 8) * this.wind * 9 * depthMotion;
        const gust = Math.sin(time * 0.53 - flower.x * 12) * this.wind * 5 * depthMotion;
        const rainBend = this.rain * (9 + depth * 4);
        const celebrationLift = this.celebration > 0 ? Math.sin(clamp(this.celebration * 1.35, 0, 1) * Math.PI) * 8 : 0;
        const tilt = wave + gust + flower.lean * 20 + rainBend;
        const headInertia = tilt * 1.18 + Math.sin(time * 1.55 + flower.phase) * 2.3 * depthMotion;

        ctx.save();
        ctx.translate(x, groundY - celebrationLift);
        ctx.scale(flower.scale, flower.scale);

        const stemH = height * stemStage;
        ctx.strokeStyle = this.mixColor("#3d9b52", "#2e5b47", this.phase / 4);
        ctx.lineWidth = 3.1 + depth * 0.7;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(tilt * 0.35, -stemH * 0.55, tilt, -stemH);
        ctx.stroke();

        if (leafStage > 0) {
          ctx.save();
          ctx.translate(tilt * 0.45, -stemH * 0.53);
          ctx.scale(leafStage, leafStage);
          ctx.fillStyle = this.mixColor("#65b85e", "#35574b", this.phase / 4);
          ctx.beginPath();
          ctx.ellipse(-8, 1, 10 + depth * 2, 4.7, -0.45 - this.wind * 0.25, 0, Math.PI * 2);
          ctx.ellipse(8, -5, 9 + depth * 2, 4.2, 0.45 + this.wind * 0.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        if (budStage > 0) {
          const headX = headInertia;
          const headY = -stemH;
          ctx.save();
          ctx.translate(headX, headY);
          ctx.rotate(headInertia * 0.006);
          const close = clamp(this.rain * 0.38, 0, 0.38);
          const open = petalStage * (1 - close) * (1 + Math.sin(this.celebration * Math.PI) * 0.22);
          const radius = (7.5 + depth * 2.3) * Math.max(0.38, budStage);
          const centerColor = this.mixColor("#ffd15c", "#b49a60", this.phase / 4);
          ctx.fillStyle = `hsl(${flower.hue} 78% ${lerp(62, 42, this.phase / 4)}%)`;
          for (let p = 0; p < flower.petals; p += 1) {
            const angle = (p / flower.petals) * Math.PI * 2;
            const stretch = radius * (1.15 + open * 0.7);
            ctx.save();
            ctx.rotate(angle);
            ctx.translate(0, -radius * open * 0.72);
            ctx.scale(Math.max(0.15, open), Math.max(0.18, open));
            ctx.beginPath();
            ctx.ellipse(0, -stretch * 0.53, radius * 0.54, stretch * 0.78, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          ctx.fillStyle = centerColor;
          ctx.beginPath();
          ctx.arc(0, 0, radius * 0.62, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(88,65,34,${0.22 + this.phase * 0.05})`;
          for (let dot = 0; dot < 7; dot += 1) {
            const angle = dot * 2.4;
            ctx.beginPath();
            ctx.arc(Math.cos(angle) * radius * 0.34, Math.sin(angle) * radius * 0.34, 0.7, 0, Math.PI * 2);
            ctx.fill();
          }
          if (this.rain > 0.1) {
            ctx.fillStyle = `rgba(210,240,255,${this.rain * 0.8})`;
            ctx.beginPath();
            ctx.arc(-radius * 0.28, -radius * 0.25, 1.6 + depth * 0.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
        ctx.restore();
      });
    }

    drawGrass(ctx, w, h, time, layer) {
      const yBase = h * (0.79 + layer * 0.065);
      const stateDark = this.phase / 4;
      const colors = [
        this.mixColor("#4b9b55", "#284c42", stateDark),
        this.mixColor("#3d9b52", "#203f38", stateDark),
        this.mixColor("#2d894a", "#19352f", stateDark)
      ];
      ctx.strokeStyle = colors[layer];
      ctx.lineCap = "round";
      this.grass.filter(blade => blade.layer === layer).forEach(blade => {
        const x = (blade.x + blade.offset) * w;
        const y = yBase + Math.sin(blade.x * 22) * 5;
        const waveTravel = Math.sin(time * (1.65 + layer * 0.17) - blade.x * 12 + blade.phase);
        const gustTravel = Math.sin(time * 0.63 - blade.x * 22);
        const rainBend = this.rain * (8 + layer * 5);
        const celebrationWave = this.celebration > 0 ? Math.sin(time * 4 + blade.x * 18) * 4 : 0;
        const bend = (waveTravel * 7 + gustTravel * 4) * this.wind * (0.65 + layer * 0.25) + rainBend + celebrationWave;
        const height = blade.height * (1 - this.rain * 0.1);
        ctx.lineWidth = blade.width;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.quadraticCurveTo(x + bend * 0.25, y - height * 0.56, x + bend, y - height);
        ctx.stroke();
      });
    }

    drawFrogs(ctx, w, h, time) {
      this.frogs.forEach((frog, index) => {
        const rainHide = this.rain * (10 + index * 2);
        const celebrationJump = this.animalReaction === "celebrate"
          ? Math.abs(Math.sin(time * (4.8 + index * 0.6) + frog.phase)) * 23
          : 0;
        const randomJumpWindow = (time + frog.phase) % (7 + index * 1.7);
        const randomJump = randomJumpWindow < 0.55 ? Math.sin((randomJumpWindow / 0.55) * Math.PI) * 9 : 0;
        const errorFlinch = this.animalReaction === "error" && performance.now() < this.animalReactionUntil
          ? Math.sin(time * 12 + index) * 3
          : 0;
        const breathing = 1 + Math.sin(time * 2.4 + frog.phase) * 0.028;
        const x = frog.x * w + errorFlinch;
        const y = frog.y * h + rainHide - celebrationJump - randomJump;
        const scale = frog.scale * (0.8 + w / 1200);

        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale * breathing);

        ctx.globalAlpha = 0.18;
        ctx.fillStyle = "#16392c";
        ctx.beginPath();
        ctx.ellipse(0, 14 + celebrationJump * 0.7, 28, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.fillStyle = frog.color;
        ctx.strokeStyle = "#285f3b";
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(0, 0, 22, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(-12, -15, 9, 0, Math.PI * 2);
        ctx.arc(12, -15, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        const blinkCycle = (time * 0.8 + frog.phase + index) % 5.7;
        const blink = blinkCycle > 5.35 ? 0.5 : 4.2;
        ctx.fillStyle = "#1f3030";
        ctx.beginPath();
        ctx.ellipse(-12, -15, 3.8, blink, 0, 0, Math.PI * 2);
        ctx.ellipse(12, -15, 3.8, blink, 0, 0, Math.PI * 2);
        ctx.fill();

        if (blink > 1) {
          ctx.fillStyle = "#fff";
          ctx.beginPath();
          ctx.arc(-13, -17, 1.1, 0, Math.PI * 2);
          ctx.arc(11, -17, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.strokeStyle = "#305f40";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 2, 8, 0.15, Math.PI - 0.15);
        ctx.stroke();

        ctx.strokeStyle = "#347443";
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-17, 8);
        ctx.lineTo(-27, 17);
        ctx.moveTo(17, 8);
        ctx.lineTo(27, 17);
        ctx.stroke();
        ctx.restore();
      });
    }

    drawButterflies(ctx, w, h, time) {
      const nightFade = 1 - clamp((this.phase - 2.8) / 1.1, 0, 0.78);
      const celebrationBoost = this.celebration > 0 ? 1 : 0;
      this.butterflies.forEach((butterfly, index) => {
        const x = butterfly.x * w;
        const y = (butterfly.y + Math.sin(time * 1.4 + butterfly.phase + butterfly.x * 5) * 0.045) * h;
        const wing = Math.sin(time * (8 + index * 0.4) + butterfly.phase);
        const scale = butterfly.size * (0.65 + w / 1400);
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        ctx.globalAlpha = nightFade * (0.6 + celebrationBoost * 0.4);
        ctx.rotate(Math.sin(time * 0.7 + butterfly.phase) * 0.25);
        ctx.fillStyle = `hsl(${butterfly.hue} 78% 64%)`;
        ctx.beginPath();
        ctx.ellipse(-5, -2, 7 * Math.abs(wing) + 2, 5, -0.5, 0, Math.PI * 2);
        ctx.ellipse(5, -2, 7 * Math.abs(wing) + 2, 5, 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#4b3d4f";
        ctx.fillRect(-1, -5, 2, 10);
        ctx.restore();
      });

      if (this.phase > 2.8) {
        const fireflyAlpha = clamp((this.phase - 2.8) / 0.8, 0, 1);
        for (let i = 0; i < 26; i += 1) {
          const x = ((i * 0.137 + time * 0.003 * (i % 3 + 1)) % 1) * w;
          const y = (0.58 + (i % 9) * 0.04 + Math.sin(time * 0.7 + i) * 0.025) * h;
          const pulse = 0.3 + 0.7 * Math.max(0, Math.sin(time * 1.7 + i * 1.4));
          const r = 1.2 + pulse * 1.8;
          const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 5);
          glow.addColorStop(0, `rgba(255,246,116,${fireflyAlpha * pulse})`);
          glow.addColorStop(1, "rgba(255,246,116,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x, y, r * 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    drawPetals(ctx, w, h, time) {
      if (this.rain > 0.68) return;
      const alpha = 1 - this.phase / 5;
      this.petals.forEach(petal => {
        const x = petal.x * w;
        const y = petal.y * h;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(time * 1.1 + petal.phase);
        ctx.globalAlpha = alpha * 0.72;
        ctx.fillStyle = `hsl(${petal.hue} 78% 77%)`;
        ctx.beginPath();
        ctx.ellipse(0, 0, petal.size, petal.size * 0.48, 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    drawCelebration(ctx, w, h, time) {
      this.celebrationPetals.forEach(petal => {
        ctx.save();
        ctx.translate(petal.x * w, petal.y * h);
        ctx.rotate(petal.rotation);
        ctx.globalAlpha = clamp(petal.life / 1.2, 0, 1);
        ctx.fillStyle = `hsl(${petal.hue} 86% 72%)`;
        ctx.beginPath();
        ctx.ellipse(0, 0, petal.size, petal.size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      this.sparkles.forEach(sparkle => {
        const x = sparkle.x * w;
        const y = sparkle.y * h;
        const pulse = 0.45 + 0.55 * Math.sin(time * 5 + sparkle.phase);
        const size = sparkle.size * pulse;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(time + sparkle.phase);
        ctx.globalAlpha = clamp(sparkle.life / 0.9, 0, 1);
        ctx.fillStyle = "#fff6a7";
        ctx.beginPath();
        ctx.moveTo(0, -size * 2);
        ctx.lineTo(size * 0.45, -size * 0.45);
        ctx.lineTo(size * 2, 0);
        ctx.lineTo(size * 0.45, size * 0.45);
        ctx.lineTo(0, size * 2);
        ctx.lineTo(-size * 0.45, size * 0.45);
        ctx.lineTo(-size * 2, 0);
        ctx.lineTo(-size * 0.45, -size * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      });
    }

    drawRain(ctx, w, h) {
      if (this.rain < 0.01) return;
      const ground = h * 0.94;
      const slant = this.wind * 18;
      ctx.save();
      ctx.lineCap = "round";
      this.rainDrops.forEach((drop, index) => {
        drop.y += drop.speed * (0.016 + this.rain * 0.012);
        drop.x += slant / w * 0.004 * drop.depth;
        if (drop.y > 1.05) {
          drop.y = random(-0.3, -0.02);
          drop.x = random(-0.08, 1);
          if (this.splashes.length < 70 && Math.random() < 0.58) {
            this.splashes.push({
              x: clamp(drop.x, 0, 1) * w,
              y: ground - random(0, h * 0.15),
              radius: 1,
              life: 1,
              depth: drop.depth
            });
          }
        }
        if (drop.x > 1.15) drop.x = -0.1;
        const x = drop.x * w;
        const y = drop.y * h;
        const alpha = this.rain * (0.26 + drop.depth * 0.58);
        ctx.strokeStyle = `rgba(184,225,255,${alpha})`;
        ctx.lineWidth = 0.7 + drop.depth * 1.2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + slant * 0.18 * drop.depth, y + drop.length * drop.depth);
        ctx.stroke();
      });

      ctx.strokeStyle = `rgba(200,235,255,${this.rain * 0.7})`;
      this.splashes.forEach(splash => {
        ctx.globalAlpha = splash.life * this.rain;
        ctx.lineWidth = 0.8 + splash.depth;
        ctx.beginPath();
        ctx.ellipse(splash.x, splash.y, splash.radius * 1.6, splash.radius * 0.48, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(splash.x, splash.y);
        ctx.quadraticCurveTo(splash.x - 3, splash.y - 9 * splash.life, splash.x - 6, splash.y - 2);
        ctx.moveTo(splash.x, splash.y);
        ctx.quadraticCurveTo(splash.x + 3, splash.y - 8 * splash.life, splash.x + 7, splash.y - 1);
        ctx.stroke();
      });

      const puddle = ctx.createLinearGradient(0, h * 0.78, 0, h);
      puddle.addColorStop(0, "rgba(93,143,174,0)");
      puddle.addColorStop(1, `rgba(87,139,177,${this.rain * 0.18})`);
      ctx.globalAlpha = 1;
      ctx.fillStyle = puddle;
      ctx.fillRect(0, h * 0.76, w, h * 0.24);
      ctx.restore();
    }

    drawAtmosphere(ctx, w, h) {
      const darkness = clamp(this.phase / 4, 0, 1);
      if (darkness > 0) {
        const vignette = ctx.createRadialGradient(w * 0.5, h * 0.45, Math.min(w, h) * 0.18, w * 0.5, h * 0.45, Math.max(w, h) * 0.72);
        vignette.addColorStop(0, "rgba(10,18,44,0)");
        vignette.addColorStop(1, `rgba(8,12,33,${darkness * 0.28})`);
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, w, h);
      }

      if (this.rain > 0.1) {
        ctx.fillStyle = `rgba(76,104,138,${this.rain * 0.08})`;
        ctx.fillRect(0, 0, w, h);
      }
    }
  }

  class AudioGarden {
    constructor() {
      this.context = null;
      this.master = null;
      this.musicGain = null;
      this.enabled = true;
      this.started = false;
      this.tension = 0;
      this.stepTimer = null;
      this.step = 0;
      this.rainSource = null;
      this.rainGain = null;
      this.padOscillators = [];
    }

    async unlock() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return false;
      if (!this.context) {
        this.context = new AudioContextClass();
        this.master = this.context.createGain();
        this.musicGain = this.context.createGain();
        this.master.gain.value = 0.72;
        this.musicGain.gain.value = 0.13;
        this.musicGain.connect(this.master);
        this.master.connect(this.context.destination);
      }
      if (this.context.state === "suspended") {
        await this.context.resume();
      }
      return this.context.state === "running";
    }

    async startMusic() {
      const unlocked = await this.unlock();
      if (!unlocked || this.started) return unlocked;
      this.started = true;
      this.createPad();
      this.scheduleMusicLoop();
      return true;
    }

    createPad() {
      const frequencies = [130.81, 196.0, 261.63];
      frequencies.forEach((frequency, index) => {
        const oscillator = this.context.createOscillator();
        const gain = this.context.createGain();
        oscillator.type = index === 1 ? "triangle" : "sine";
        oscillator.frequency.value = frequency;
        gain.gain.value = 0.012;
        oscillator.connect(gain);
        gain.connect(this.musicGain);
        oscillator.start();
        this.padOscillators.push({ oscillator, gain });
      });
    }

    scheduleMusicLoop() {
      const tick = () => {
        if (!this.started) return;
        if (this.enabled && this.context?.state === "running") {
          const basePatterns = [
            [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46],
            [523.25, 622.25, 739.99, 622.25, 493.88, 587.33, 698.46, 587.33],
            [466.16, 554.37, 698.46, 554.37, 440.0, 523.25, 659.25, 523.25],
            [392.0, 466.16, 587.33, 466.16, 369.99, 440.0, 554.37, 440.0],
            [349.23, 415.3, 523.25, 415.3, 329.63, 392.0, 493.88, 392.0]
          ];
          const pattern = basePatterns[this.tension];
          const note = pattern[this.step % pattern.length];
          this.playTone(note, 0.16 + this.tension * 0.025, "triangle", 0.07 + this.tension * 0.008, this.musicGain);
          if (this.step % 2 === 0) {
            this.playTone(note / 2, 0.3, "sine", 0.032, this.musicGain);
          }
          if (this.tension >= 2 && this.step % 2 === 1) {
            this.playNoiseHit(0.03 + this.tension * 0.005);
          }
          this.step += 1;
        }
        const interval = Math.max(285, 530 - this.tension * 52);
        this.stepTimer = window.setTimeout(tick, interval);
      };
      tick();
    }

    setTension(level) {
      this.tension = clamp(Math.round(level), 0, 4);
      if (!this.context) return;
      const now = this.context.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setTargetAtTime(0.13 + this.tension * 0.012, now, 0.18);
      const padSets = [
        [130.81, 196.0, 261.63],
        [123.47, 185.0, 246.94],
        [116.54, 174.61, 233.08],
        [98.0, 146.83, 196.0],
        [87.31, 130.81, 174.61]
      ];
      this.padOscillators.forEach((entry, index) => {
        entry.oscillator.frequency.setTargetAtTime(padSets[this.tension][index], now, 0.25);
        entry.gain.gain.setTargetAtTime(0.012 + this.tension * 0.003, now, 0.25);
      });
    }

    setEnabled(enabled) {
      this.enabled = Boolean(enabled);
      if (this.master && this.context) {
        this.master.gain.setTargetAtTime(this.enabled ? 0.72 : 0.0001, this.context.currentTime, 0.03);
      }
    }

    playTone(frequency, duration = 0.2, type = "sine", volume = 0.08, destination = this.master) {
      if (!this.enabled || !this.context || this.context.state !== "running") return;
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      const now = this.context.currentTime;
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      oscillator.connect(gain);
      gain.connect(destination || this.master);
      oscillator.start(now);
      oscillator.stop(now + duration + 0.03);
    }

    playNoiseHit(volume = 0.03) {
      if (!this.enabled || !this.context) return;
      const length = Math.floor(this.context.sampleRate * 0.08);
      const buffer = this.context.createBuffer(1, length, this.context.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / length);
      }
      const source = this.context.createBufferSource();
      const filter = this.context.createBiquadFilter();
      const gain = this.context.createGain();
      filter.type = "bandpass";
      filter.frequency.value = 900;
      gain.gain.value = volume;
      source.buffer = buffer;
      source.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      source.start();
    }

    playSelect() {
      this.playTone(660, 0.08, "sine", 0.05);
      window.setTimeout(() => this.playTone(880, 0.12, "sine", 0.05), 55);
    }

    playError(level) {
      const base = 310 - level * 22;
      this.playTone(base, 0.22, "triangle", 0.08);
      window.setTimeout(() => this.playTone(base * 0.75, 0.28, "sine", 0.07), 130);
      this.playDuck();
    }

    playDuck() {
      if (!this.enabled || !this.context) return;
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      const filter = this.context.createBiquadFilter();
      const now = this.context.currentTime;
      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(310, now);
      oscillator.frequency.exponentialRampToValueAtTime(145, now + 0.12);
      oscillator.frequency.exponentialRampToValueAtTime(235, now + 0.23);
      filter.type = "lowpass";
      filter.frequency.value = 1100;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
      oscillator.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      oscillator.start(now);
      oscillator.stop(now + 0.28);
    }

    playMeme(category) {
      const map = {
        gamer: [523.25, 659.25, 783.99],
        spider: [392, 466.16, 349.23],
        tacos: [440, 554.37, 659.25],
        concrete: [220, 277.18, 329.63],
        mix: [493.88, 587.33, 739.99],
        empty: [587.33, 698.46, 880]
      };
      const notes = map[category] || map.empty;
      notes.forEach((note, index) => {
        window.setTimeout(() => this.playTone(note, 0.18, index % 2 ? "triangle" : "sine", 0.07), index * 105);
      });
    }

    startRain() {
      if (!this.context || this.rainSource) return;
      const length = this.context.sampleRate * 2;
      const buffer = this.context.createBuffer(1, length, this.context.sampleRate);
      const data = buffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < length; i += 1) {
        const white = Math.random() * 2 - 1;
        last = last * 0.97 + white * 0.03;
        data[i] = last * 2.2;
      }
      const source = this.context.createBufferSource();
      const filter = this.context.createBiquadFilter();
      const gain = this.context.createGain();
      filter.type = "highpass";
      filter.frequency.value = 560;
      gain.gain.value = 0.0001;
      source.buffer = buffer;
      source.loop = true;
      source.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      source.start();
      gain.gain.setTargetAtTime(this.enabled ? 0.13 : 0.0001, this.context.currentTime, 0.18);
      this.rainSource = source;
      this.rainGain = gain;
    }

    stopRain() {
      if (!this.rainSource || !this.context) return;
      const source = this.rainSource;
      const gain = this.rainGain;
      gain.gain.setTargetAtTime(0.0001, this.context.currentTime, 0.25);
      window.setTimeout(() => {
        try { source.stop(); } catch (_) {}
      }, 900);
      this.rainSource = null;
      this.rainGain = null;
    }

    playCelebration() {
      const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 880, 1046.5];
      notes.forEach((note, index) => {
        window.setTimeout(() => {
          this.playTone(note, 0.34, index % 2 ? "triangle" : "sine", 0.095);
          if (index % 2 === 0) this.playTone(note / 2, 0.42, "sine", 0.035);
        }, index * 210);
      });
    }
  }

  class GardenGame {
    constructor() {
      this.introScreen = document.getElementById("introScreen");
      this.gardenScreen = document.getElementById("gardenScreen");
      this.enterButton = document.getElementById("enterButton");
      this.soundToggle = document.getElementById("soundToggle");
      this.gardenStage = document.getElementById("gardenStage");
      this.canvas = document.getElementById("sceneCanvas");
      this.hideouts = Array.from(document.querySelectorAll(".hideout"));
      this.confirmModal = document.getElementById("confirmModal");
      this.confirmCopy = document.getElementById("confirmCopy");
      this.chooseOtherButton = document.getElementById("chooseOtherButton");
      this.confirmOpenButton = document.getElementById("confirmOpenButton");
      this.memeModal = document.getElementById("memeModal");
      this.memeCard = document.getElementById("memeCard");
      this.memeVisual = document.getElementById("memeVisual");
      this.memeTag = document.getElementById("memeTag");
      this.memeTitle = document.getElementById("memeTitle");
      this.memeText = document.getElementById("memeText");
      this.memeAttempts = document.getElementById("memeAttempts");
      this.memeContinueButton = document.getElementById("memeContinueButton");
      this.messageModal = document.getElementById("messageModal");
      this.messageLines = document.getElementById("messageLines");
      this.readMessageButton = document.getElementById("readMessageButton");
      this.replayCelebrationButton = document.getElementById("replayCelebrationButton");
      this.playAgainButton = document.getElementById("playAgainButton");
      this.restartButton = document.getElementById("restartButton");
      this.gameOverPanel = document.getElementById("gameOverPanel");
      this.gardenBubble = document.getElementById("gardenBubble");
      this.audioNudge = document.getElementById("audioNudge");
      this.lifeFlowers = Array.from(document.querySelectorAll(".life-flower"));
      this.debugPanel = document.getElementById("debugPanel");
      this.audio = new AudioGarden();
      this.scene = new SceneEngine(this.canvas, this.gardenStage, data => this.updateDebug(data));
      this.attemptsUsed = 0;
      this.correctId = null;
      this.falseIds = new Set();
      this.openedIds = new Set();
      this.pendingHideout = null;
      this.locked = false;
      this.demoMode = new URLSearchParams(location.search).get("demo") === "1";
      this.debugMode = new URLSearchParams(location.search).get("debug") === "1";
      this.soundEnabled = true;
      this.lastFocus = null;
      this.demoRunning = false;
      this.installEvents();
      this.newRound();
      if (this.debugMode) this.debugPanel.classList.remove("is-hidden");
      if (this.demoMode) {
        document.documentElement.dataset.demo = "1";
        window.setTimeout(() => this.startDemo(), 250);
      }
    }

    installEvents() {
      this.enterButton.addEventListener("click", () => this.enterGarden(true));
      this.soundToggle.addEventListener("click", () => this.toggleSound());
      this.hideouts.forEach(button => {
        button.addEventListener("click", () => this.selectHideout(button));
      });
      this.chooseOtherButton.addEventListener("click", () => this.cancelSelection());
      this.confirmOpenButton.addEventListener("click", () => this.confirmSelection());
      this.memeContinueButton.addEventListener("click", () => this.closeMeme());
      this.restartButton.addEventListener("click", () => this.restart());
      this.playAgainButton.addEventListener("click", () => {
        this.closeModal(this.messageModal);
        this.restart();
      });
      this.replayCelebrationButton.addEventListener("click", () => {
        this.scene.replayCelebration();
        this.audio.playCelebration();
      });
      this.readMessageButton.addEventListener("click", () => this.readMessage());
      document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !this.confirmModal.classList.contains("is-hidden")) {
          this.cancelSelection();
        }
      });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          this.scene.stop();
        } else if (!this.gardenScreen.classList.contains("is-hidden")) {
          this.scene.start();
        }
      });
    }

    newRound() {
      const ids = this.hideouts.map(button => button.dataset.hideoutId);
      const shuffled = [...ids].sort(() => Math.random() - 0.5);
      this.correctId = shuffled[0];
      this.falseIds = new Set(shuffled.slice(1, 1 + CONFIG.falseHideouts));
      this.openedIds.clear();
      this.attemptsUsed = 0;
      this.pendingHideout = null;
      this.locked = false;
      this.hideouts.forEach(button => {
        button.classList.remove("is-selected", "is-opened", "is-opening", "is-winning");
        button.disabled = false;
      });
      this.updateAttempts();
    }

    async enterGarden(fromGesture = false) {
      if (fromGesture) {
        const unlocked = await this.audio.startMusic();
        if (!unlocked) {
          this.audioNudge.classList.remove("is-hidden");
        }
      }
      this.introScreen.classList.add("is-hidden");
      this.gardenScreen.classList.remove("is-hidden");
      this.scene.resize();
      this.scene.start();
      this.scene.worldStart = performance.now();
      if (!fromGesture && this.demoMode) {
        this.audio.startMusic().then(unlocked => {
          if (!unlocked) this.audioNudge.classList.remove("is-hidden");
        });
      }
    }

    async toggleSound() {
      this.soundEnabled = !this.soundEnabled;
      if (this.soundEnabled) {
        await this.audio.startMusic();
      }
      this.audio.setEnabled(this.soundEnabled);
      this.soundToggle.setAttribute("aria-pressed", String(this.soundEnabled));
      this.soundToggle.setAttribute("aria-label", this.soundEnabled ? "Desactivar sonido" : "Activar sonido");
      this.audioNudge.classList.add("is-hidden");
    }

    selectHideout(button) {
      if (this.locked || button.disabled || this.openedIds.has(button.dataset.hideoutId)) return;
      this.audio.unlock();
      this.audio.playSelect();
      this.pendingHideout = button;
      button.classList.add("is-selected");
      this.confirmCopy.textContent = `Puedes elegir otro escondite. Todavía te quedan ${this.remainingAttemptsText()}.`;
      this.openModal(this.confirmModal, this.chooseOtherButton);
    }

    cancelSelection() {
      if (!this.pendingHideout) {
        this.closeModal(this.confirmModal);
        return;
      }
      const selected = this.pendingHideout;
      this.closeModal(this.confirmModal);
      window.setTimeout(() => selected.classList.remove("is-selected"), 40);
      this.pendingHideout = null;
    }

    async confirmSelection() {
      if (!this.pendingHideout || this.locked) return;
      this.locked = true;
      this.confirmOpenButton.disabled = true;
      const button = this.pendingHideout;
      const id = button.dataset.hideoutId;
      button.classList.add("is-opening");
      this.closeModal(this.confirmModal);
      await wait(CONFIG.reducedMotion ? 40 : 520);
      this.confirmOpenButton.disabled = false;

      if (id === this.correctId) {
        await this.startVictory(button);
        return;
      }

      this.openedIds.add(id);
      button.classList.remove("is-selected", "is-opening");
      button.classList.add("is-opened");
      button.disabled = true;
      this.pendingHideout = null;
      await this.registerFailure(this.falseIds.has(id));
    }

    async registerFailure(special) {
      this.attemptsUsed += 1;
      this.updateAttempts();
      this.scene.setPhase(this.attemptsUsed, CONFIG.stateTransitionMs);
      this.scene.reactAnimals("error");
      this.audio.setTension(this.attemptsUsed);
      this.audio.playError(this.attemptsUsed);

      if (this.attemptsUsed >= CONFIG.maxAttempts) {
        this.scene.rainTarget = 1;
        window.setTimeout(() => this.audio.startRain(), 120);
      }

      this.showBubble(pick(BUBBLES));
      await wait(CONFIG.reducedMotion ? 50 : 330);
      const message = special ? pick(MEME_MESSAGES) : pick(EMPTY_MESSAGES);
      this.showMeme(message);
      this.locked = false;
    }

    showMeme(message) {
      this.memeCard.dataset.theme = message.category;
      this.memeTag.textContent = message.tag;
      this.memeTitle.textContent = message.title;
      this.memeText.textContent = message.text;
      const remaining = CONFIG.maxAttempts - this.attemptsUsed;
      this.memeAttempts.textContent = remaining > 0
        ? `Todavía te quedan ${remaining} ${remaining === 1 ? "oportunidad" : "oportunidades"}.`
        : "La lluvia ya llegó. Puedes mirar el jardín y volver a intentarlo.";
      this.memeContinueButton.textContent = remaining > 0 ? "Seguir buscando" : "Mirar la lluvia";
      this.memeVisual.innerHTML = this.getMemeVisual(message.category);
      this.audio.playMeme(message.category);
      this.openModal(this.memeModal, this.memeContinueButton);
    }

    closeMeme() {
      this.closeModal(this.memeModal);
      if (this.attemptsUsed >= CONFIG.maxAttempts) {
        this.gameOverPanel.classList.remove("is-hidden");
        this.hideouts.forEach(button => {
          button.disabled = true;
        });
      }
    }

    async restart() {
      this.gameOverPanel.classList.add("is-hidden");
      this.audio.stopRain();
      this.audio.setTension(0);
      this.scene.reset();
      this.newRound();
      this.locked = true;
      await wait(CONFIG.reducedMotion ? 60 : 1750);
      this.hideouts.forEach(button => {
        button.disabled = false;
      });
      this.locked = false;
      this.showBubble("El sol volvió. Los escondites cambiaron.");
    }

    async startVictory(button) {
      this.pendingHideout = null;
      button.classList.remove("is-opening", "is-selected");
      button.classList.add("is-winning");
      this.hideouts.forEach(item => {
        item.disabled = true;
      });
      this.audio.stopRain();
      this.audio.setTension(0);
      this.audio.playCelebration();
      this.scene.celebrate();
      this.showBubble("¡Lo encontraste! Mira cómo despierta el jardín.");
      await wait(CONFIG.reducedMotion ? 250 : CONFIG.celebrationMs);
      this.locked = false;
      this.openModal(this.messageModal, this.readMessageButton);
    }

    updateAttempts() {
      this.lifeFlowers.forEach((flower, index) => {
        flower.classList.toggle("is-used", index < this.attemptsUsed);
      });
      if (this.debugMode) {
        document.getElementById("debugAttempts").textContent = String(this.attemptsUsed);
      }
    }

    remainingAttemptsText() {
      const remaining = CONFIG.maxAttempts - this.attemptsUsed;
      return `${remaining} ${remaining === 1 ? "oportunidad" : "oportunidades"}`;
    }

    showBubble(text) {
      this.gardenBubble.textContent = text;
      this.gardenBubble.classList.add("is-visible");
      clearTimeout(this.bubbleTimer);
      this.bubbleTimer = window.setTimeout(() => {
        this.gardenBubble.classList.remove("is-visible");
      }, 2200);
    }

    openModal(modal, focusTarget) {
      this.lastFocus = document.activeElement;
      modal.classList.remove("is-hidden");
      window.setTimeout(() => focusTarget?.focus(), 60);
    }

    closeModal(modal) {
      modal.classList.add("is-hidden");
      if (this.lastFocus instanceof HTMLElement) {
        this.lastFocus.focus({ preventScroll: true });
      }
    }

    readMessage() {
      if (!("speechSynthesis" in window)) {
        this.readMessageButton.textContent = "La voz no está disponible";
        return;
      }
      speechSynthesis.cancel();
      const text = Array.from(this.messageLines.querySelectorAll("p")).map(p => p.textContent).join(" ");
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-MX";
      utterance.rate = 0.92;
      utterance.pitch = 1.04;
      const voices = speechSynthesis.getVoices();
      const spanish = voices.find(voice => voice.lang.toLowerCase().startsWith("es"));
      if (spanish) utterance.voice = spanish;
      speechSynthesis.speak(utterance);
    }

    updateDebug(data) {
      if (!this.debugMode) return;
      document.getElementById("debugState").textContent = data.state;
      document.getElementById("debugDarkness").textContent = data.darkness;
      document.getElementById("debugRain").textContent = data.rain ? "SÍ" : "NO";
      document.getElementById("debugSun").textContent = data.sun ? "SÍ" : "NO";
      document.getElementById("debugMoon").textContent = data.moon ? "SÍ" : "NO";
      document.getElementById("debugStars").textContent = String(data.stars);
      document.getElementById("debugFps").textContent = String(data.fps);
    }

    getMemeVisual(category) {
      const common = 'stroke="#352d46" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"';
      const visuals = {
        gamer: `<svg viewBox="0 0 140 140"><rect x="20" y="38" width="100" height="64" rx="26" fill="#f7f1ff" ${common}/><path d="M45 70h22M56 59v22M92 64h.1M104 77h.1" ${common}/><path d="M38 103 28 122M102 103l10 19" ${common}/><path d="M48 38c3-16 39-16 44 0" fill="none" ${common}/><circle cx="92" cy="64" r="4" fill="#7047eb"/><circle cx="104" cy="77" r="4" fill="#ff5a9d"/></svg>`,
        spider: `<svg viewBox="0 0 140 140"><circle cx="70" cy="72" r="30" fill="#29223d" ${common}/><circle cx="70" cy="43" r="20" fill="#3a3051" ${common}/><path d="M45 58 20 40M42 72 12 68M46 87 20 105M95 58l25-18M98 72l30-4M94 87l26 18" fill="none" ${common}/><circle cx="63" cy="39" r="4" fill="#fff"/><circle cx="77" cy="39" r="4" fill="#fff"/><circle cx="63" cy="39" r="1.5" fill="#222"/><circle cx="77" cy="39" r="1.5" fill="#222"/><path d="M62 51q8 8 16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`,
        tacos: `<svg viewBox="0 0 140 140"><path d="M20 92c7-46 32-69 60-61 24 7 37 29 40 61z" fill="#ffd660" ${common}/><path d="M31 82c12-35 35-48 56-42 14 4 23 17 27 42z" fill="#f4a33b"/><path d="M43 67c15-12 34-13 49-1" fill="none" stroke="#4fa94f" stroke-width="12" stroke-linecap="round"/><circle cx="52" cy="62" r="5" fill="#d84945"/><circle cx="80" cy="58" r="5" fill="#d84945"/><circle cx="97" cy="69" r="5" fill="#d84945"/><path d="M29 92h91" ${common}/></svg>`,
        concrete: `<svg viewBox="0 0 140 140"><path d="M30 28h80l-9 93H39z" fill="#6d7e90" ${common}/><path d="M36 49h68M33 77h70M31 104h72M56 29l-7 92M84 29l7 92" fill="none" stroke="#aab8c4" stroke-width="4"/><path d="M18 104 42 62l24 42z" fill="#ffca48" ${common}/><path d="M42 77v14M42 98h.1" fill="none" ${common}/><path d="M91 18v22M80 29h22" fill="none" stroke="#fff6ad" stroke-width="5"/></svg>`,
        mix: `<svg viewBox="0 0 140 140"><path d="M24 103c12-49 24-70 46-70s37 24 46 70z" fill="#fff2c3" ${common}/><circle cx="56" cy="70" r="6" fill="#352d46"/><circle cx="84" cy="70" r="6" fill="#352d46"/><path d="M55 88q15 14 30 0" fill="none" ${common}/><path d="M40 44 24 24M100 44l16-20M70 34V12" fill="none" stroke="#62f2d0" stroke-width="6"/></svg>`,
        empty: `<svg viewBox="0 0 140 140"><path d="M70 116V55" fill="none" ${common}/><path d="M70 86c-26-23-40-4-31 15 19 1 29-5 31-15zM70 96c24-21 39-3 30 16-17 1-28-5-30-16z" fill="#69bd69" ${common}/><g fill="#fff1a3" ${common}><ellipse cx="70" cy="35" rx="13" ry="24"/><ellipse cx="92" cy="50" rx="13" ry="24" transform="rotate(60 92 50)"/><ellipse cx="48" cy="50" rx="13" ry="24" transform="rotate(-60 48 50)"/></g><circle cx="70" cy="51" r="13" fill="#f1a735" ${common}/></svg>`
      };
      return visuals[category] || visuals.empty;
    }

    async startDemo() {
      if (this.demoRunning) return;
      this.demoRunning = true;
      await this.enterGarden(false);
      await wait(5000);

      for (let count = 0; count < 4; count += 1) {
        const candidate = this.hideouts.find(button =>
          button.dataset.hideoutId !== this.correctId &&
          !this.openedIds.has(button.dataset.hideoutId)
        );
        if (!candidate) break;
        this.selectHideout(candidate);
        await wait(520);
        await this.confirmSelection();
        await wait(1150);
        this.closeMeme();
        await wait(650);
      }

      await wait(5200);
      await this.restart();
      await wait(1500);
      const correct = this.hideouts.find(button => button.dataset.hideoutId === this.correctId);
      if (correct) {
        this.selectHideout(correct);
        await wait(600);
        await this.confirmSelection();
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const game = new GardenGame();
    window.__gardenGame = game;
  });
})();
