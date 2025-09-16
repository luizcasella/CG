function main() {
  const canvas = document.querySelector('canvas');
  const gl = canvas.getContext('webgl');

  if (!gl) {
    throw new Error('WebGL not supported');
  }

  const vertexShaderGLSL = document.querySelector("#vertex-shader-2d").text;
  const fragmentShaderGLSL = document.querySelector("#fragment-shader-2d").text;

  const vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderGLSL);
  const fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderGLSL);

  const program = createProgram(gl, vertexShader, fragmentShader);

  gl.useProgram(program);
  
  // Limpa o canvas
  gl.clearColor(1.0, 1.0, 1.0, 1.0);
  gl.clear(gl.COLOR_BUFFER_BIT);

  // --- Desenho do Catavento ---

  // Suporte do catavento (um retângulo)
  addRectangle(gl, program, -0.05, -0.9, 0.05, 0.1, [0.5, 0.25, 0.0]); // Cor: Marrom

  // Pás do catavento (4 triângulos)
  // Pá 1 (Vermelha)
  addTriangle(gl, program, 0.0, 0.1, 0.5, 0.2, 0.1, 0.6, [1.0, 0.0, 0.0]);
  // Pá 2 (Verde)
  addTriangle(gl, program, 0.0, 0.1, -0.2, 0.5, -0.6, 0.1, [0.0, 1.0, 0.0]);
  // Pá 3 (Azul)
  addTriangle(gl, program, 0.0, 0.1, -0.5, -0.2, -0.1, -0.6, [0.0, 0.0, 1.0]);
  // Pá 4 (Amarela)
  addTriangle(gl, program, 0.0, 0.1, 0.2, -0.5, 0.6, -0.1, [1.0, 1.0, 0.0]);

  // Pino central do catavento (um círculo)
  addCircle(gl, program, 0.0, 0.1, 0.08, 100, [0.8, 0.8, 0.8]); // Cor: Cinza claro
}

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  const success = gl.getShaderParameter(shader, gl.COMPILE_STATUS);
  if (success) {
    return shader;
  }
  console.log(gl.getShaderInfoLog(shader));
  gl.deleteShader(shader);
}

function createProgram(gl, vertexShader, fragmentShader) {
  const program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  const success = gl.getProgramParameter(program, gl.LINK_STATUS);
  if (success) {
    return program;
  }
  console.log(gl.getProgramInfoLog(program));
  gl.deleteProgram(program);
}

function addCircle(gl, program, centerX, centerY, radius, segments, color) {
  const vertices = [centerX, centerY];
  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * 2 * Math.PI;
    vertices.push(centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle));
  }

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

  const positionLocation = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  const colorLocation = gl.getAttribLocation(program, 'color');
  gl.vertexAttrib3fv(colorLocation, color);

  gl.drawArrays(gl.TRIANGLE_FAN, 0, vertices.length / 2);
}

function addRectangle(gl, program, x1, y1, x2, y2, color) {
  const vertices = new Float32Array([
    x1, y1, x2, y1, x1, y2,
    x1, y2, x2, y1, x2, y2,
  ]);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

  const positionLocation = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  const colorLocation = gl.getAttribLocation(program, 'color');
  gl.vertexAttrib3fv(colorLocation, color);

  gl.drawArrays(gl.TRIANGLES, 0, 6);
}

function addTriangle(gl, program, x1, y1, x2, y2, x3, y3, color) {
    const vertices = new Float32Array([
        x1, y1,
        x2, y2,
        x3, y3,
    ]);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    const colorLocation = gl.getAttribLocation(program, 'color');
    gl.vertexAttrib3fv(colorLocation, color); // Define a cor para o triângulo inteiro

    gl.drawArrays(gl.TRIANGLES, 0, 3);
}


main();