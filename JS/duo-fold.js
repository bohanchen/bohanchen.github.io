/* iPhone Duo open/close animation (case study "fold" block).

   One number drives everything: the hinge angle. theta = 0 is fully open,
   theta = PI is fully closed. From it follow the cover's 3D position, the blur,
   the brightness and which picture each display shows.

   What makes it read as Apple's effect:
   1. The picture stays still behind the glass. Each screen pixel looks through
      the moving panel to a fixed picture, so panels slide over the content.
   2. Blur grows toward the free edge (distance cubed); the hinge stays sharp.
   3. The inner display starts dark and brightens as the phone opens.

   The phone here is its own model, used only for this animation: rounded,
   polished titanium edges that reflect a studio, antenna bands and a hinge
   spine. The flat CSS frame (.device-duo) is for still screens.

   Based on observations published by Empirical Health:
   https://www.empirical.health/blog/why-iphone-duo-fold-animation-works/
   All code here is our own. Plain WebGL2, no library. Draws only when the angle
   or size changes. Without WebGL2 the two CSS-framed stills are used instead. */
(function () {
  // ---- Tune the feel here ----
  const DURATION = 1100;      // ms, fully closed to fully open
  const EDGE_BLUR = 96;       // image px at the free edge, halfway open
  const INNER_BLUR = 16;      // image px on the inner display as it first appears
  const CAMERA = 310;         // mm from the screen; smaller = stronger perspective

  // ---- Device, in mm, from Apple's published sizes ----
  const HALF_W = 82.3, HALF_H = 58.9, CORNER = 10.7, THICK = 4.6; // real: 5.2, slimmed to look right this close
  const CROWN = 1.5;                 // how far the rounded metal edge curves in
  const SPINE = 1.8;                 // hinge cover, seen on the left when closed
  const COVER_Z = THICK;             // where the closed cover display sits
  const VIEW_W = 90, VIEW_H = 82;    // half of the stage, must match .fold__stage

  const VERT = `#version 300 es
    in vec3 aPos; in vec2 aLocal; in vec3 aNormal;
    uniform float uCamX;
    out vec3 vPos; out vec2 vLocal; out vec3 vNormal;
    void main() {
      vPos = aPos; vLocal = aLocal; vNormal = aNormal;
      float depth = ${CAMERA.toFixed(1)} - aPos.z;
      const float near = 100.0, far = 400.0;
      float z = (far + near) / (far - near) * depth - 2.0 * far * near / (far - near);
      gl_Position = vec4((aPos.x - uCamX) * ${CAMERA.toFixed(1)} / ${VIEW_W.toFixed(1)},
                         aPos.y * ${CAMERA.toFixed(1)} / ${VIEW_H.toFixed(1)}, z, depth);
    }`;

  // uPart: 0 inner display, still half · 1 inner display, moving half
  //        2 cover display · 3 titanium with antenna bands · 4 plain titanium
  //        5 hinge spine
  const FRAG = `#version 300 es
    precision highp float;
    in vec3 vPos; in vec2 vLocal; in vec3 vNormal;
    uniform int uPart; uniform float uTheta, uCamX;
    uniform sampler2D uImage; uniform vec2 uImageSize;
    out vec4 outColor;

    float box(vec2 p, vec2 b, float r) {
      vec2 q = abs(p) - b + r;
      return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    }
    float cover(float d) { return clamp(0.5 - d / max(fwidth(d), 1e-4), 0.0, 1.0); }

    // Gaussian blur: 32 samples on a spiral, each read from a softer mip level.
    vec3 blurred(vec2 uv, float sigma) {
      vec2 fx = dFdx(uv) * uImageSize, fy = dFdy(uv) * uImageSize;
      float sharp = 0.5 * log2(max(max(dot(fx, fx), dot(fy, fy)), 1e-6)) - 0.6;
      float lod = max(max(sharp, 0.0), log2(max(sigma * 0.55, 1.0)));
      if (sigma < 0.02) return textureLod(uImage, uv, lod).rgb;
      vec3 sum = vec3(0.0);
      for (int i = 0; i < 32; i++) {
        float r = sigma * sqrt(-2.0 * log(1.0 - (float(i) + 0.5) / 32.0));
        float a = float(i) * 2.399963;
        sum += textureLod(uImage, uv + r * vec2(cos(a), sin(a)) / uImageSize, lod).rgb;
      }
      return sum / 32.0;
    }

    // Polished titanium: mirror a simple studio made of soft light strips.
    float strip(float x, float centre, float halfWidth, float soft) {
      return 1.0 - smoothstep(halfWidth, halfWidth + soft, abs(x - centre));
    }
    vec3 titanium(vec3 n, vec3 view) {
      vec3 m = reflect(view, n);
      float a = atan(m.x, m.z);
      float light = 0.86 * strip(a, -0.92, 0.46, 0.26);  // key light, left
      light += 0.52 * strip(a, 0.98, 0.42, 0.42);        // fill light, right
      light += 0.34 * strip(a, 2.20, 0.22, 0.30);
      light += 0.40 * strip(a, -2.20, 0.20, 0.30);
      // Side lights fade toward the poles, so the corners fall off smoothly.
      light *= 1.0 - smoothstep(0.15, 0.80, abs(m.y));
      light += 0.15 + 0.42 * smoothstep(0.45, 0.95, m.y) + 0.12 * smoothstep(0.45, 0.95, -m.y);
      light += 0.10 * pow(1.0 - abs(dot(n, view)), 3.0);
      return light * vec3(1.0, 0.975, 0.94);
    }

    void main() {
      vec3 cam = vec3(uCamX, 0.0, ${CAMERA.toFixed(1)});
      vec3 view = normalize(vPos - cam);
      if (uPart >= 3) {
        vec3 metal = titanium(normalize(vNormal), view);
        if (uPart == 3) { // antenna bands near the outer corners
          vec2 a = abs(vLocal);
          float side = a.x > 72.0 ? abs(a.y - 41.5) : 9.0;
          float top = a.y > 55.0 ? abs(a.x - 63.5) : 9.0;
          metal = mix(metal, vec3(0.50, 0.49, 0.47) + 0.18 * metal, cover(min(side, top) - 0.55));
        }
        // The spine sits in the shade of the two halves.
        if (uPart == 5) metal = metal * 0.55 + 0.03;
        outColor = vec4(metal, 1.0);
        return;
      }
      // Glass outline: one rounded rectangle across both halves, inside the metal.
      float body = box(vLocal, vec2(${HALF_W.toFixed(1)}, ${HALF_H.toFixed(1)}), ${CORNER.toFixed(1)}) + ${CROWN.toFixed(1)};
      float alpha = cover(body);
      if (alpha < 0.01) discard;

      bool isCover = uPart == 2;
      vec2 centre = isCover ? vec2(40.95, 0.0) : vec2(0.0);
      vec2 halfSize = isCover ? vec2(38.6, 56.15) : vec2(78.85, 55.45);
      vec2 p = vLocal - centre;
      float screen = box(p, halfSize, isCover && p.x < 0.0 ? 1.8 : 7.6);

      // Look through the panel to the picture, which stays still behind it.
      float planeZ = isCover ? ${COVER_Z.toFixed(2)} : 0.0;
      vec2 q = cam.xy + (vPos.xy - cam.xy) * (planeZ - cam.z) / (vPos.z - cam.z);
      vec2 rel = q - centre;
      vec2 uv = vec2(rel.x, -rel.y) / (2.0 * halfSize) + 0.5;

      float s = sin(uTheta), c = cos(uTheta);
      float d = clamp(abs(vLocal.x) / ${HALF_W.toFixed(1)}, 0.0, 1.0);
      float sigma = uPart == 0
        ? ${INNER_BLUR.toFixed(1)} * smoothstep(0.0, 1.0, max(0.0, -c))
        : ${EDGE_BLUR.toFixed(1)} * s * d * d * d;
      vec3 image = blurred(uv, sigma);

      // Past the edge of the picture there is only bezel; soften that edge too.
      float mm = 2.0 * halfSize.y / uImageSize.y;
      // The cover picture runs on at the hinge side, so no gap opens beside it.
      float outside = max((isCover ? rel.x : abs(rel.x)) - halfSize.x, abs(rel.y) - halfSize.y);
      float inside = 1.0 - smoothstep(-1.0, 1.0, outside / max(sigma * mm * 1.6, 0.12));
      vec3 bezel = vec3(0.045, 0.045, 0.048);
      image = mix(bezel, image, sin(uTheta) < 0.001 ? 1.0 : inside);

      float gain;
      if (isCover) gain = 1.0 - 0.35 * s * s;
      else {
        gain = c > 0.0 ? 0.5 + 0.5 * c : 0.5 + 0.2 * c;
        if (uPart == 1) gain *= 1.0 - 0.5 * s * d;
      }
      image *= gain;

      // Black glass border, with the fine lip where it meets the display.
      vec3 frame = bezel + 0.05 * pow(1.0 - abs(dot(normalize(vNormal), view)), 2.0);
      frame = mix(frame, vec3(0.17), 0.7 * cover(abs(screen - 0.12) - 0.10));
      frame = mix(frame, vec3(0.0), cover(-body - 0.22));
      vec3 color = mix(frame, image, cover(screen));
      // The cover camera is hardware: it stays sharp and moves with the panel.
      if (isCover) color = mix(color, vec3(0.0), cover(length(vLocal - vec2(71.27, 48.2)) - 3.15));
      outColor = vec4(color * alpha, alpha);
    }`;

  function outline() {
    const pts = [[0, -HALF_H]];
    const arc = (cx, cy, from) => {
      for (let i = 0; i <= 12; i++) {
        const a = from + (i / 12) * (Math.PI / 2);
        pts.push([cx + CORNER * Math.cos(a), cy + CORNER * Math.sin(a)]);
      }
    };
    arc(HALF_W - CORNER, -HALF_H + CORNER, -Math.PI / 2);
    arc(HALF_W - CORNER, HALF_H - CORNER, 0);
    pts.push([0, HALF_H]);
    return pts;
  }
  const OUTLINE = outline();

  // place(u, y, w): u = mm from the hinge, w = mm along the panel's facing side.
  const still = { at: (u, y, w) => [u, y, w], turn: (nx, ny, nw) => [nx, ny, nw] };
  const moving = (theta) => {
    const c = Math.cos(theta), s = Math.sin(theta);
    return {
      at: (u, y, w) => [-u * c + w * s, y, u * s + w * c],
      turn: (nx, ny, nw) => [-nx * c + nw * s, ny, nx * s + nw * c],
    };
  };

  function face(place, w, flip) {
    const v = [], n = place.turn(0, 0, w < 0 ? -1 : 1);
    [[0, -1], [1, -1], [1, 1], [0, -1], [1, 1], [0, 1]].forEach(([a, b]) => {
      const u = a * HALF_W, y = b * HALF_H;
      v.push(...place.at(u, y, w), flip ? -u : u, y, ...n);
    });
    return v;
  }

  // Cross-section of the metal edge, front to back: a soft rounded bar. Each
  // point is [inset from the outline, depth, outward normal, facing normal].
  // The first and last tuck under the glass so no light shows through the join.
  const PROFILE = (() => {
    const out = [[CROWN + 0.8, -0.04, 0, 1]], power = 2 / 2.6;
    for (let i = 0; i <= 20; i++) {
      const a = Math.PI / 2 - (i / 20) * Math.PI, c = Math.max(0, Math.cos(a)), s = Math.sin(a), sign = Math.sign(s);
      const nx = Math.pow(c, 2 - power), nw = sign * Math.pow(Math.abs(s), 2 - power), len = Math.hypot(nx, nw);
      out.push([CROWN * (1 - Math.pow(c, power)), -THICK / 2 + sign * Math.pow(Math.abs(s), power) * (THICK / 2), nx / len, nw / len]);
    }
    out.push([CROWN + 0.8, -THICK + 0.04, 0, -1]);
    return out;
  })();
  // Outward direction at each outline point (smooth around the corners).
  const OUTWARD = OUTLINE.map(([x, y]) => {
    const cx = HALF_W - CORNER, cy = HALF_H - CORNER;
    const dx = Math.max(0, x - cx), dy = Math.sign(y) * Math.max(0, Math.abs(y) - cy), len = Math.hypot(dx, dy) || 1;
    return [dx / len, dy / len];
  });

  function edge(place) {
    const v = [];
    const point = (i, j) => {
      const [x, y] = OUTLINE[i], [nx, ny] = OUTWARD[i], [inset, w, out, facing] = PROFILE[j];
      v.push(...place.at(x - nx * inset, y - ny * inset, w), x, y, ...place.turn(nx * out, ny * out, facing));
    };
    for (let i = 0; i < OUTLINE.length - 1; i++) {
      for (let j = 0; j < PROFILE.length - 1; j++) {
        point(i, j); point(i + 1, j); point(i + 1, j + 1);
        point(i, j); point(i + 1, j + 1); point(i, j + 1);
      }
    }
    return v;
  }

  // Hinge cover: an arc that joins the backs of the two halves. It has no width
  // when the phone is open and wraps the left side when it's closed.
  function spine(theta) {
    const v = [], steps = 16, closed = (1 - Math.cos(theta)) / 2;
    const flat = (1 - SPINE / THICK) * closed * closed, radius = THICK - 0.05;
    const end = [-Math.sin(theta), -Math.cos(theta)];
    const at = (i) => {
      const t = i / steps, a = t * theta;
      const round = [-Math.sin(a), -Math.cos(a)];
      const chord = [end[0] * t, -1 + (end[1] + 1) * t];
      return { x: radius * (round[0] + (chord[0] - round[0]) * flat), z: radius * (round[1] + (chord[1] - round[1]) * flat), n: round };
    };
    for (let i = 0; i < steps; i++) {
      const a = at(i), b = at(i + 1), h = HALF_H - 0.5;
      [[a, -h], [b, -h], [b, h], [a, -h], [b, h], [a, h]].forEach(([p, y]) => v.push(p.x, y, p.z, 0, y, p.n[0], 0, p.n[1]));
    }
    return v;
  }
  // Volume buttons on the top edge, side button on the right.
  // Each is a thin raised bar whose normal turns from facing us to facing out.
  const BUTTONS = [[36.2, 58.2, 47.6, 59.6, 0, 1], [49.6, 58.2, 60.9, 59.6, 0, 1], [81.6, 7, 83, 25.9, 1, 0]].flatMap(([x0, y0, x1, y1, ox, oy]) =>
    [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]].flatMap(([a, b]) => {
      const out = ox ? a : b;
      return [a ? x1 : x0, b ? y1 : y0, -THICK / 2, 0, 0, ox * out, oy * out, 1.05 - out];
    })
  );

  const load = (src) =>
    new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = src;
    });
  function createRenderer(canvas, images) {
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!gl) return null;
    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, source]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    const U = (name) => gl.getUniformLocation(program, name);
    const u = { part: U("uPart"), theta: U("uTheta"), camX: U("uCamX"), size: U("uImageSize") };
    const textures = images.map((im) => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return { t, size: [im.naturalWidth, im.naturalHeight] };
    });

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    [["aPos", 3, 0], ["aLocal", 2, 12], ["aNormal", 3, 20]].forEach(([name, size, offset]) => {
      const loc = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 32, offset);
    });
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    return (open) => {
      const theta = Math.PI * (1 - open);
      const leaf = moving(theta);
      const camX = (HALF_W / 2) * (0.5 - 0.5 * Math.cos(theta)); // keeps the device centred
      const draw = (part, data, texture) => {
        gl.uniform1i(u.part, part);
        if (texture) {
          gl.bindTexture(gl.TEXTURE_2D, texture.t);
          gl.uniform2fv(u.size, texture.size);
        }
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.DYNAMIC_DRAW);
        gl.drawArrays(gl.TRIANGLES, 0, data.length / 8);
      };
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(u.theta, theta);
      gl.uniform1f(u.camX, camX);
      const [closedImage, openImage] = textures;
      draw(4, BUTTONS);
      draw(5, spine(theta));
      draw(3, edge(still));
      draw(0, face(still, 0, false), openImage);
      draw(3, edge(leaf));
      // Only the side facing the viewer is drawn, so the far side never shows through.
      const edgeOn = leaf.at(0, 0, 0), normal = [Math.sin(theta), Math.cos(theta)];
      const facing = (camX - edgeOn[0]) * normal[0] + (CAMERA - edgeOn[2]) * normal[1] > 0;
      if (facing) draw(1, face(leaf, 0, true), openImage);
      else draw(2, face(leaf, -THICK, false), closedImage);
    };
  }

  function setup(root) {
    root.querySelectorAll(".fold").forEach((el) => {
      const stage = el.querySelector(".fold__stage");
      const canvas = el.querySelector("canvas");
      const toggle = el.querySelector(".fold__switch input");
      const range = el.querySelector(".fold__range");
      const output = el.querySelector(".fold__angle");
      const reduce = matchMedia("(prefers-reduced-motion: reduce)");
      let open = 0, render = null, frame = 0, touched = false;

      const show = (value) => {
        open = Math.min(1, Math.max(0, value));
        const degrees = Math.round(open * 180);
        range.value = degrees;
        range.style.setProperty("--fill", `calc(10px + ${open} * (100% - 20px))`); // to the thumb's centre
        range.setAttribute("aria-valuetext", `${degrees} degrees open`);
        output.textContent = `${degrees}°`;
        el.classList.toggle("is-open", open >= 0.5);
        if (render) render(open);
      };
      const moveTo = (target) => {
        cancelAnimationFrame(frame);
        toggle.checked = target === 1;
        if (reduce.matches || !render) return show(target);
        const from = open, time = Math.max(200, DURATION * Math.abs(target - from));
        let start = 0;
        const step = (now) => {
          start = start || now;
          const t = Math.min(1, (now - start) / time);
          const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
          show(from + (target - from) * eased);
          if (t < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      };

      toggle.addEventListener("change", () => { touched = true; moveTo(toggle.checked ? 1 : 0); });
      range.addEventListener("input", () => {
        touched = true;
        cancelAnimationFrame(frame);
        show(range.value / 180);
        toggle.checked = open >= 0.5;
      });
      show(0);

      const resize = () => {
        const scale = Math.min(2, window.devicePixelRatio || 1);
        const w = Math.round(stage.clientWidth * scale), h = Math.round(stage.clientHeight * scale);
        if (w && h && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; }
        if (render) render(open);
      };
      const start = async () => {
        try {
          const images = await Promise.all([load(el.dataset.closed), load(el.dataset.open)]);
          render = createRenderer(canvas, images);
          if (!render) return;
          resize();
          new ResizeObserver(resize).observe(stage);
          el.classList.add("is-live");
        } catch (e) { render = null; } // keep the stills
      };
      canvas.addEventListener("webglcontextlost", () => { render = null; el.classList.remove("is-live"); });

      // Load just before it scrolls into view, then open once as a demonstration.
      let ready = null;
      new IntersectionObserver((entries, io) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        ready = start();
      }, { rootMargin: "800px" }).observe(stage);
      new IntersectionObserver(async (entries, io) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        await ready;
        setTimeout(() => { if (!touched && !reduce.matches && render) moveTo(1); }, 700);
      }, { threshold: 0.7 }).observe(stage);
    });
  }

  window.setupDuoFold = setup;
})();
