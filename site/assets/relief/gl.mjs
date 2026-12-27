// What every drawing in relief asks of the graphics card: programs, textures, buffers.

const HEAD = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2DShadow;
`;
const PICTURE = [
  ['TEXTURE_MIN_FILTER', 'min'],
  ['TEXTURE_MAG_FILTER', 'mag'],
];
/** The kinds of texture: how the card keeps a point, which of its parts are given, in which numbers. */
const KINDS = {
  bytes: ['RGBA8', 'RGBA', 'UNSIGNED_BYTE'],
  floats: ['RGBA16F', 'RGBA', 'FLOAT'],
  heights: ['R16F', 'RED', 'FLOAT'],
};

function compiled(gl, kind, source) {
  const shader = gl.createShader(kind);
  gl.shaderSource(shader, HEAD + source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost())
    throw new Error(gl.getShaderInfoLog(shader));
  return shader;
}
/** A program with its values: use() makes it the current one, set({ name: value }) gives the values that it knows, where
 *  a value is a number, a list of numbers, a matrix, or { unit, texture }; whole numbers are given as Int32Array. */
export function program(gl, vertex, fragment) {
  const made = gl.createProgram();
  gl.attachShader(made, compiled(gl, gl.VERTEX_SHADER, vertex));
  gl.attachShader(made, compiled(gl, gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(made);
  if (!gl.getProgramParameter(made, gl.LINK_STATUS) && !gl.isContextLost())
    throw new Error(gl.getProgramInfoLog(made));
  const places = new Map();
  for (let i = 0; i < (gl.getProgramParameter(made, gl.ACTIVE_UNIFORMS) ?? 0); i++) {
    const { name } = gl.getActiveUniform(made, i);
    places.set(name, gl.getUniformLocation(made, name));
  }
  const give = (place, value) => {
    if (typeof value === 'number') gl.uniform1f(place, value);
    else if (value.texture) {
      gl.activeTexture(gl.TEXTURE0 + value.unit);
      gl.bindTexture(gl.TEXTURE_2D, value.texture);
      gl.uniform1i(place, value.unit);
    } else if (value.length === 16) gl.uniformMatrix4fv(place, false, value);
    else gl[`uniform${value.length}${value instanceof Int32Array ? 'i' : 'f'}v`](place, value);
  };
  return {
    use: () => gl.useProgram(made),
    set(values) {
      for (const [name, value] of Object.entries(values)) if (places.has(name)) give(places.get(name), value);
    },
  };
}
/** A picture kept by the card. smooth: read between its points; mips: with its smaller and softer copies. */
export function texture(gl, wide, high, { kind = 'bytes', smooth = false, mips = false } = {}) {
  const [inner, parts, type] = KINDS[kind].map(name => gl[name]);
  const made = gl.createTexture();
  const near = smooth ? gl.LINEAR : gl.NEAREST;
  gl.bindTexture(gl.TEXTURE_2D, made);
  gl.texImage2D(gl.TEXTURE_2D, 0, inner, wide, high, 0, parts, type, null);
  const filters = { min: mips ? gl.LINEAR_MIPMAP_LINEAR : near, mag: near };
  for (const [name, which] of PICTURE) gl.texParameteri(gl.TEXTURE_2D, gl[name], filters[which]);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return {
    texture: made,
    wide,
    high,
    fill(data) {
      gl.bindTexture(gl.TEXTURE_2D, made);
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, wide, high, parts, type, data);
      if (mips) gl.generateMipmap(gl.TEXTURE_2D);
    },
    drop: () => gl.deleteTexture(made),
  };
}
/** A list of points for the card. parts: [place, how many numbers, offset, whether it advances with the copies]. */
export function points(gl, data, stride, parts) {
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  for (const [place, size, offset, copies = 0] of parts) {
    gl.enableVertexAttribArray(place);
    gl.vertexAttribPointer(place, size, gl.FLOAT, false, stride * 4, offset * 4);
    gl.vertexAttribDivisor(place, copies);
  }
  return buffer;
}
/** The square that covers a sheet or the whole screen: four corners from -1 to 1. */
export function sheet(gl) {
  const made = gl.createVertexArray();
  gl.bindVertexArray(made);
  points(gl, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), 2, [[0, 2, 0]]);
  return {
    draw() {
      gl.bindVertexArray(made);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
  };
}
/** Draws something through which one sees what is behind. */
export function through(gl, draw) {
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  draw();
  gl.disable(gl.BLEND);
}
