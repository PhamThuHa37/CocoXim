/**
 * WebGL2 wind & ocean-shimmer shader for the COCOXIM hero banner backdrop.
 * Gently sways the tropical palm trees, beach umbrella, and right-side palm frond,
 * while adding a subtle sunlit shimmer to the ocean surf — with zero edge halos.
 */
export function initHeroBannerCanvas(
  canvas: HTMLCanvasElement | null,
  imageSrc: string
): () => void {
  if (!canvas) return () => {};

  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  if (!gl) return () => {};

  const vsSource = `#version 300 es
  in vec2 a_pos;
  out vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }`;

  const fsSource = `#version 300 es
  precision highp float;

  in vec2 v_uv;
  out vec4 outColor;

  uniform sampler2D u_tex;
  uniform float u_time;

  // Smooth box mask helper
  float regionMask(vec2 uv, vec2 minB, vec2 maxB, vec2 feather) {
    vec2 lo = smoothstep(minB, minB + feather, uv);
    vec2 hi = 1.0 - smoothstep(maxB - feather, maxB, uv);
    return lo.x * lo.y * hi.x * hi.y;
  }

  void main() {
    vec2 uv = v_uv;

    // 1. Palm trees canopy & trunks (top-right): anchored near right edge (x -> 1.0)
    float palmZone = regionMask(uv, vec2(0.56, 0.0), vec2(1.05, 0.60), vec2(0.08, 0.08));
    // Anchor trunk base so right-edge trunks bend smoothly rather than sliding off-screen
    float anchorX = smoothstep(1.0, 0.72, uv.x);
    float anchorY = smoothstep(0.56, 0.14, uv.y);
    float palmWeight = palmZone * (0.28 + 0.72 * anchorX) * (0.35 + 0.65 * anchorY);

    float breezePrimary = sin(u_time * 0.92 + uv.y * 2.5) * 0.0042;
    float breezeSecondary = sin(u_time * 1.65 - uv.x * 5.0 + uv.y * 4.0) * 0.0020;
    float frondFlutter = sin(u_time * 2.75 + uv.x * 22.0 + uv.y * 18.0) * 0.0011;

    vec2 palmOffset = vec2(
      (breezePrimary + breezeSecondary + frondFlutter) * palmWeight,
      (sin(u_time * 1.15 + uv.x * 6.0) * 0.0018 + frondFlutter * 0.8) * palmWeight
    );

    // 2. Small palm frond on far right beside Citrus carton
    float smallLeafZone = regionMask(uv, vec2(0.88, 0.59), vec2(0.97, 0.84), vec2(0.025, 0.035));
    float smallLeafAnchor = smoothstep(0.84, 0.62, uv.y);
    vec2 smallLeafOffset = vec2(
      sin(u_time * 1.9 + uv.y * 12.0) * 0.0028 * smallLeafZone * smallLeafAnchor,
      cos(u_time * 1.4 + uv.x * 10.0) * 0.0010 * smallLeafZone * smallLeafAnchor
    );

    // 3. Left beach umbrella & chair subtle tropical breeze
    float umbrellaZone = regionMask(uv, vec2(0.01, 0.35), vec2(0.24, 0.66), vec2(0.04, 0.05));
    float umbrellaTop = smoothstep(0.66, 0.38, uv.y);
    vec2 umbrellaOffset = vec2(
      sin(u_time * 1.05 + uv.y * 4.5) * 0.0022 * umbrellaZone * umbrellaTop,
      cos(u_time * 0.85 + uv.x * 5.0) * 0.0012 * umbrellaZone * umbrellaTop
    );

    // 4. Gentle ocean wave shimmer along shoreline
    float oceanZone = regionMask(uv, vec2(0.0, 0.41), vec2(1.0, 0.58), vec2(0.04, 0.04));
    vec2 oceanOffset = vec2(
      sin(u_time * 1.2 + uv.y * 42.0 + uv.x * 8.0) * 0.0009 * oceanZone,
      sin(u_time * 1.5 + uv.x * 16.0) * 0.0005 * oceanZone
    );

    vec2 finalUv = clamp(
      uv + palmOffset + smallLeafOffset + umbrellaOffset + oceanOffset,
      vec2(0.001),
      vec2(0.999)
    );

    vec4 col = texture(u_tex, finalUv);

    // Subtle sunlit sparkle shimmer on ocean surf
    float sparkle = pow(
      max(0.0, sin(uv.x * 55.0 + u_time * 1.6) * sin(uv.y * 65.0 - u_time * 1.1)),
      12.0
    ) * oceanZone * 0.06;
    col.rgb += vec3(1.0, 0.98, 0.9) * sparkle;

    outColor = col;
  }`;

  const compile = (type: number, src: string): WebGLShader | null => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const prog = gl.createProgram();
  if (!prog) return () => {};
  const vs = compile(gl.VERTEX_SHADER, vsSource);
  const fs = compile(gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    gl.deleteProgram(prog);
    return () => {};
  }

  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.deleteProgram(prog);
    return () => {};
  }

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  const aPos = gl.getAttribLocation(prog, 'a_pos');
  const uTex = gl.getUniformLocation(prog, 'u_tex');
  const uTime = gl.getUniformLocation(prog, 'u_time');

  let disposed = false;
  let imageReady = false;
  let rafId = 0;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    if (disposed) return;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    imageReady = true;
    resize();
    drawFrame(performance.now());
  };
  img.src = imageSrc;

  const resize = () => {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;
  const start = performance.now();

  const drawFrame = (now: number) => {
    if (disposed) return;
    if (imageReady) {
      resize();
      const t = prefersReduced ? 0.0 : (now - start) * 0.001;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog);
      gl.enableVertexAttribArray(aPos);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(uTex, 0);
      gl.uniform1f(uTime, t);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    if (!prefersReduced) {
      rafId = requestAnimationFrame(drawFrame);
    }
  };

  window.addEventListener('resize', resize, { passive: true });
  rafId = requestAnimationFrame(drawFrame);

  return () => {
    disposed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    gl.deleteTexture(tex);
    gl.deleteBuffer(buf);
    gl.deleteProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
  };
}
