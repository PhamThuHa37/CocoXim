/**
 * WebGL2 palm-canopy wind shader for the original COCOXIM hero banner.
 * Applies a gentle, multi-phase breeze exclusively to the palm tree fronds
 * on the top-right while keeping all coconut cartons, headline text,
 * beach umbrella, and sand completely untouched and static.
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

  float regionMask(vec2 uv, vec2 minB, vec2 maxB, vec2 feather) {
    vec2 lo = smoothstep(minB, minB + feather, uv);
    vec2 hi = 1.0 - smoothstep(maxB - feather, maxB, uv);
    return lo.x * lo.y * hi.x * hi.y;
  }

  void main() {
    vec2 uv = v_uv;

    // Strictly target only the palm canopy on the top-right:
    // Keep well above the Organic 1000ml cap (starts around uv.y = 0.408, uv.x = 0.72..0.78)
    // and fade smoothly to zero near the right edge trunks so overall tree shape holds.
    float upperCanopy = regionMask(uv, vec2(0.58, 0.0), vec2(1.02, 0.395), vec2(0.06, 0.055));
    float rightCanopy = regionMask(uv, vec2(0.81, 0.0), vec2(1.02, 0.52), vec2(0.05, 0.06));
    float canopyMask = max(upperCanopy, rightCanopy);

    // Explicitly protect the Organic carton cap zone (uv.x: 0.70..0.80, uv.y > 0.385)
    float capProtect = 1.0 - regionMask(uv, vec2(0.70, 0.37), vec2(0.81, 0.55), vec2(0.03, 0.03));
    float anchorRight = smoothstep(1.0, 0.76, uv.x);
    float weight = canopyMask * capProtect * (0.25 + 0.75 * anchorRight);

    // Multi-layered gentle breeze with staggered phase across different fronds
    float sway1 = sin(u_time * 0.85 + uv.y * 3.2) * 0.0034;
    float sway2 = sin(u_time * 1.45 - uv.x * 5.5 + uv.y * 4.5) * 0.0018;
    float frondTip = sin(u_time * 2.3 + uv.x * 20.0 + uv.y * 16.0) * 0.0009;

    vec2 offset = vec2(
      (sway1 + sway2 + frondTip) * weight,
      (sin(u_time * 1.05 + uv.x * 5.0) * 0.0014 + frondTip * 0.65) * weight
    );

    vec2 sampleUv = clamp(uv + offset, vec2(0.001), vec2(0.999));
    outColor = texture(u_tex, sampleUv);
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
