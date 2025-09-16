function main() {
  const canvas = document.querySelector('canvas');
  const gl = canvas.getContext('webgl');

  if (!gl) {
    throw new Error('WebGL not supported');
  }

  var vertexShaderGLSL = document.querySelector("#vertex-shader-2d").text;
  var fragmentShaderGLSL = document.querySelector("#fragment-shader-2d").text;

  var vertexShader = createShader(gl, gl.VERTEX_SHADER, vertexShaderGLSL);
  var fragmentShader = createShader(gl, gl.FRAGMENT_SHADER, fragmentShaderGLSL);

  var program = createProgram(gl, vertexShader, fragmentShader);

  gl.useProgram(program);

  // Desenhar o retângulo original
  addRectangle(gl, program, -0.81, 0.51, 0.96, -0.51, [0.0, 0.0, 0.0]);
  addRectangle(gl, program, -0.8, 0.5, 0.95, -0.5, [0.0, 0.0, 1.0]);



  // Adicionar dois círculos
  addCircle(gl, program, -0.5, -0.5, 0.25, [0.0, 0.0, 0.0]);
  addCircle(gl, program, 0.5, -0.5, 0.25, [0.0, 0.0, 0.0]);
  addCircle(gl, program, -0.5, -0.5, 0.15, [255.0, 255.0, 255.0]);
  addCircle(gl, program, 0.5, -0.5, 0.15, [255.0, 255.0, 255.0]);

  // Adicionar dois novos retângulos
  addRectangle(gl, program, -0.71, 0.31, -0.09, -0.01, [0.0, 0.0, 0.0]);  //contorno janela1
  addRectangle(gl, program, -0.01, -0.01, 0.61, 0.31, [0.0, 0.0, 0.0]);     //janela1
  addRectangle(gl, program, -0.7, 0.3, -0.1, 0.0, [0.0, 128.0, 128.0]);  //contorno janela2
  addRectangle(gl, program, 0.0, 0.0, 0.6, 0.3, [0.0, 128.0, 128.0]);     //janela2
  addRectangle(gl, program, 0.84, -0.01, 0.95, -0.16, [0.0, 0.0, 0.0]);   //contorno farol 
  addRectangle(gl, program, 0.85, 0.0, 0.95, -0.15, [255.0, 0.0, 0.0]);   //farol 
  addRectangle(gl, program, 0.74, -0.01, 0.95, 0.5, [0.0, 0.0, 0.0]); //contorno bico do carro
  addRectangle(gl, program, 0.75, 0.0, 1.0, 1.0, [255.0, 255.0, 255.0]); //bico do carro
  addRectangle(gl, program, -0.88, -0.35, -0.78, -0.4, [0.0, 0.0, 0.0]);  //escape
}

function createShader(gl, type, source) {
  var shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  var success = gl.getShaderParameter(shader, gl.COMPILE_STATUS);
  if (success) {
    return shader;
  }

  console.log(gl.getShaderInfoLog(shader));
  gl.deleteShader(shader);
}

function createProgram(gl, vertexShader, fragmentShader) {
  var program = gl.createProgram();
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  var success = gl.getProgramParameter(program, gl.LINK_STATUS);
  if (success) {
    return program;
  }

  console.log(gl.getProgramInfoLog(program));
  gl.deleteProgram(program);
}

// Função para criar os vértices de um círculo
function createCircleVertices(centerX, centerY, radius, segments) {
  const vertices = [];
  vertices.push(centerX, centerY); // Centro do círculo

  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * 2 * Math.PI;
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);
    vertices.push(x, y);
  }

  return new Float32Array(vertices);
}

// Função para adicionar um círculo
function addCircle(gl, program, centerX, centerY, radius, color) {
  const circleVertices = createCircleVertices(centerX, centerY, radius, 180);

  // Criar buffers
  const circleBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, circleBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, circleVertices, gl.STATIC_DRAW);

  // Configurar posição
  const positionLocation = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  // Configurar cor
  const colorLocation = gl.getAttribLocation(program, 'color');
  const circleColors = [];
  for (let i = 0; i < circleVertices.length; i++) {
    circleColors.push(...color);
  }
  const colorBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(circleColors), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(colorLocation);
  gl.vertexAttribPointer(colorLocation, 3, gl.FLOAT, false, 0, 0);

  // Desenhar o círculo
  gl.drawArrays(gl.TRIANGLE_FAN, 0, circleVertices.length / 2);
}

// Função para adicionar um retângulo
function addRectangle(gl, program, x1, y1, x2, y2, color) {
  // Definir os vértices do retângulo
  const rectangleVertices = new Float32Array([
    x1, y1,
    x2, y1,
    x2, y2,
    x1, y1,
    x2, y2,
    x1, y2,
  ]);

  // Criar buffer de vértices
  const rectangleBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, rectangleBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, rectangleVertices, gl.STATIC_DRAW);

  // Configurar posição
  const positionLocation = gl.getAttribLocation(program, 'position');
  gl.enableVertexAttribArray(positionLocation);
  gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

  // Configurar cor
  const colorLocation = gl.getAttribLocation(program, 'color');
  const rectangleColors = [];
  for (let i = 0; i < 6; i++) { // 6 vértices (2 triângulos)
    rectangleColors.push(...color);
  }
  const colorBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(rectangleColors), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(colorLocation);
  gl.vertexAttribPointer(colorLocation, 3, gl.FLOAT, false, 0, 0);

  // Desenhar o retângulo
  gl.drawArrays(gl.TRIANGLES, 0, 6);
}

main();