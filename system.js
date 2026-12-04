/* image system */
/* image system */
const image = new Image();
let imageData = '';

const imageInput = document.createElement('input');
imageInput.type = 'file';
imageInput.accept = 'image/*';
imageInput.style.display = 'none';
document.body.appendChild(imageInput);

document.getElementById('changeImage')
  .addEventListener('click', () => {
    imageInput.click();
  });

imageInput.addEventListener('change', (e) => {
  const file = e.target.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onload = (event) => {
      imageData = event.target.result;
      image.onload = () => draw();
      image.src = imageData;
    };

    reader.readAsDataURL(file);
  }
});

/* canvas */
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  const width = document.body.clientWidth;
  const height = document.body.clientHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  canvas.style.width = width + "px";
  canvas.style.height = height + "px";

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);

new ResizeObserver(resizeCanvas).observe(document.body);

resizeCanvas();

const phi = (1 + Math.sqrt(5)) / 2;


function buildShape(shape = "icosahedron", sides = 6) {
  let vertices = [];

  if (shape === "triangle" || shape === "hexagon" || shape === "polygon") {
    const count = shape === "triangle" ? 3 : shape === "hexagon" ? 6 : Math.max(3, Math.floor(sides));

    for (let i = 0; i < count; i++) {
      const angle = Math.PI * 2 * i / count;
      vertices.push([Math.cos(angle), Math.sin(angle), 0]);
    }
  }

  else if (shape === "tetrahedron") {
    vertices = [
      [1, 1, 1],
      [1, -1, -1],
      [-1, 1, -1],
      [-1, -1, 1]
    ];
  }

  else if (shape === "cube") {
    for (const x of [-1, 1]) {
      for (const y of [-1, 1]) {
        for (const z of [-1, 1]) {
          vertices.push([x, y, z]);
        }
      }
    }
  }

  else if (shape === "octahedron") {
    vertices = [
      [1, 0, 0], [-1, 0, 0],
      [0, 1, 0], [0, -1, 0],
      [0, 0, 1], [0, 0, -1]
    ];
  }

  else if (shape === "dodecahedron") {
    const phi = (1 + Math.sqrt(5)) / 2;

    for (const x of [-1, 1]) {
      for (const y of [-1, 1]) {
        for (const z of [-1, 1]) {
          vertices.push([x, y, z]);
        }
      }
    }

    for (const a of [-1 / phi, 1 / phi]) {
      for (const b of [-phi, phi]) {
        vertices.push([0, a, b]);
        vertices.push([a, b, 0]);
        vertices.push([b, 0, a]);
      }
    }
  }

  else {
    const phi = (1 + Math.sqrt(5)) / 2;

    vertices = [
      [-1, phi, 0], [1, phi, 0],
      [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi],
      [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1],
      [-phi, 0, -1], [-phi, 0, 1]
    ];
  }

  let minDistance = Infinity;

  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const a = vertices[i];
      const b = vertices[j];

      const d = Math.hypot(
        a[0] - b[0],
        a[1] - b[1],
        a[2] - b[2]
      );

      minDistance = Math.min(minDistance, d);
    }
  }

  const edges = [];

  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const a = vertices[i];
      const b = vertices[j];

      const d = Math.hypot(
        a[0] - b[0],
        a[1] - b[1],
        a[2] - b[2]
      );

      if (Math.abs(d - minDistance) < 0.0001) {
        edges.push([i, j]);
      }
    }
  }

  return { vertices, edges };
}

const objects = [
  {
    shape: "icosahedron",
    left: 1060,
    top: 100,
    size: 1000,
    speedX: 0.002,
    speedY: 0.002,
    color: "#f6f7f8",
    lineWidth: 1,
    angleX: 0,
    angleY: 0,
    imageVisible: true,
    imageX: 1050,
    imageY: 220
  },
  {
    shape: "hexagon",
    left: 750,
    top: 500,
    size: 400,
    speedX: 0.002,
    speedY: 0.002,
    color: "#f6f7f8",
    lineWidth: 1,
    angleX: 0.8,
    angleY: 0.2,

    imageVisible: false,
    imageX: 1060,
    imageY: 350
  },
  {
    shape: "hexagon",
    left: 1200,
    top: 600,
    size: 600,
    speedX: 0.003,
    speedY: 0.001,
    color: "#f6f7f8",
    lineWidth: 1,
    angleX: 1,
    angleY: 0.5,

    imageVisible: false,
    imageX: 1060,
    imageY: 350
  },
  {
    shape: "hexagon",
    left: 600,
    top: 100,
    size: 300,
    speedX: 0.001,
    speedY: 0.005,
    color: "#f6f7f8",
    lineWidth: 1,
    angleX: 0.5,
    angleY: 1,

    imageVisible: false,
    imageX: 1060,
    imageY: 350
  },
  {
    shape: "hexagon",
    left: 400,
    top: 450,
    size: 200,
    speedX: 0.003,
    speedY: 0.002,
    color: "#f6f7f8",
    lineWidth: 1,
    angleX: 1,
    angleY: 0.5,

    imageVisible: false,
    imageX: 1060,
    imageY: 350
  },
  {
    shape: "tetrahedron",
    left: 900,
    top: 500,
    size: 100,
    speedX: 0.001,
    speedY: 0.001,
    color: "#f6f7f8",
    lineWidth: 1,
    angleX: 0,
    angleY: 0,

    imageVisible: false,
    imageX: 1060,
    imageY: 350
  },
  {
    shape: "tetrahedron",
    left: 650,
    top: 250,
    size: 150,
    speedX: 0.002,
    speedY: 0.0005,
    color: "#f6f7f8",
    lineWidth: 1,
    angleX: 5,
    angleY: 0,

    imageVisible: false,
    imageX: 1060,
    imageY: 350
  },
];

function rotate(v, angleX, angleY) {
  let [x, y, z] = v;

  let y1 =
    y * Math.cos(angleX) -
    z * Math.sin(angleX);

  let z1 =
    y * Math.sin(angleX) +
    z * Math.cos(angleX);

  y = y1;
  z = z1;

  let x1 =
    x * Math.cos(angleY) +
    z * Math.sin(angleY);

  let z2 =
    -x * Math.sin(angleY) +
    z * Math.cos(angleY);

  return [x1, y, z2];
}

function project(v, obj) {
  const camera = 5;
  const focal = obj.size;

  const scale = focal / (camera - v[2]);

  return [
    obj.left + v[0] * scale,
    obj.top - v[1] * scale
  ];
}


function getConvexHull(points) {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const cross = (o, a, b) =>
    (a[0] - o[0]) * (b[1] - o[1]) -
    (a[1] - o[1]) * (b[0] - o[0]);

  const lower = [];
  for (const p of sorted) {
    while (lower.length >= 2 &&
      cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
      lower.pop();
    }
    lower.push(p);
  }

  const upper = [];
  for (const p of [...sorted].reverse()) {
    while (upper.length >= 2 &&
      cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
      upper.pop();
    }
    upper.push(p);
  }

  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

function draw() {
  ctx.clearRect(
    0,
    0,
    canvas.width / (window.devicePixelRatio || 1),
    canvas.height / (window.devicePixelRatio || 1)
  );

  for (const obj of objects) {
    obj.angleX += obj.speedX;
    obj.angleY += obj.speedY;

    if (!obj.geometry) {
      obj.geometry = buildShape(obj.shape, obj.sides);
    }

    const { vertices, edges } = obj.geometry;

    const rotated = vertices.map(v =>
      rotate(v, obj.angleX, obj.angleY)
    );

    const projected = rotated.map(v =>
      project(v, obj)
    );

    if (obj.imageVisible && image.complete && image.naturalWidth > 0 && image.naturalHeight > 0) {
      const hull = getConvexHull(projected);

      if (hull.length >= 3) {
        const xs = hull.map(p => p[0]);
        const ys = hull.map(p => p[1]);

        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);

        const width = maxX - minX;
        const height = maxY - minY;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(hull[0][0], hull[0][1]);

        for (let i = 1; i < hull.length; i++) {
          ctx.lineTo(hull[i][0], hull[i][1]);
        }

        ctx.closePath();
        ctx.clip();

        const imageScale = Math.max(
          450 / image.naturalWidth,
          450 / image.naturalHeight
        );

        const imageWidth = image.naturalWidth * imageScale;
        const imageHeight = image.naturalHeight * imageScale;

        ctx.globalAlpha = 0.8;

        ctx.drawImage(
          image,
          obj.imageX - imageWidth / 2,
          obj.imageY - imageHeight / 2,
          imageWidth,
          imageHeight
        );
        ctx.restore();
      }
    }

    ctx.beginPath();

    for (const [i, j] of edges) {
      ctx.moveTo(
        projected[i][0],
        projected[i][1]
      );

      ctx.lineTo(
        projected[j][0],
        projected[j][1]
      );
    }

    ctx.strokeStyle = obj.color;
    ctx.lineWidth = obj.lineWidth;
    ctx.stroke();
  }

  requestAnimationFrame(draw);
}

draw();

/* status and skills */
const statFields = [...document.querySelectorAll('input.bigint-input')];
const [str, con, pow, dex, , siz, int, edu] = statFields;
const statInputs = { str, con, pow, dex, siz, int, edu };
const has = input => input.value.trim() !== '';

// 整数、2^2048、1.5×2^2048、10^30 などを整数として読み取る
function parseBigIntExpression(raw) {
  const value = String(raw).trim().replace(/[,_\s]/g, '').replace(/×/g, '*');
  if (!value) return null;
  try { return BigInt(value); } catch { }

  let match = value.match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))[＊*](\d+)\^([+-]?\d+)$/);
  if (!match) {
    const simplePower = value.match(/^([+-]?)(\d+)\^([+-]?\d+)$/);
    if (simplePower) match = [' ', simplePower[1] + '1', simplePower[2], simplePower[3]];
  }
  if (!match) return null;

  const [, coefficientText, baseText, exponentText] = match;
  const exponent = Number(exponentText);
  if (!Number.isSafeInteger(exponent) || Math.abs(exponent) > 100000) return null;
  const base = BigInt(baseText);
  if (base < 2n || exponent < 0) return null;

  const negative = coefficientText.startsWith('-');
  const unsigned = coefficientText.replace(/^[+-]/, '');
  const decimals = (unsigned.split('.')[1] || '').length;
  const numerator = BigInt(unsigned.replace('.', '') || '0') * (base ** BigInt(exponent));
  const denominator = 10n ** BigInt(decimals);
  const rounded = (numerator + denominator / 2n) / denominator;
  return negative ? -rounded : rounded;
}

const readBigInt = input => {
  if (!has(input)) return null;
  return parseBigIntExpression(input.value);
};
const bigIntOrZero = input => readBigInt(input) ?? 0n;
const floorDiv = (value, divisor) => value / BigInt(divisor);

// 大きな整数だけを、約3桁の仮数×2^指数で短く表示する
function formatBigInt(value) {
  const number = BigInt(value);
  const negative = number < 0n;
  const absolute = negative ? -number : number;
  if (absolute < 1000000n) return number.toString();

  let exponent = absolute.toString(2).length - 1;
  const power = 1n << BigInt(exponent);
  let mantissa = (absolute * 100n + power / 2n) / power;
  if (mantissa >= 200n) {
    mantissa = (mantissa + 1n) / 2n;
    exponent += 1;
  }
  const whole = mantissa / 100n;
  const fraction = (mantissa % 100n).toString().padStart(2, '0').replace(/0+$/, '');
  return `${negative ? '-' : ''}${whole}${fraction ? '.' + fraction : ''}×2^${exponent}`;
}

const formatRatio = (numerator, denominator) => `${formatBigInt(numerator)}/${formatBigInt(denominator)}`;

/* skills */
const skillList = [
  { value: 0, label: '信用' },
  { value: 'dex-half', label: '回避' },
  { value: 'options', label: '近接戦闘' },
  { value: 20, label: '投擲' },
  { value: 'options', label: '射撃' },
  { value: 30, label: '応急手当' },
  { value: 1, label: '鍵開け' },
  { value: 10, label: '手さばき' },
  { value: 20, label: '聞き耳' },
  { value: 20, label: '隠密' },
  { value: 1, label: '精神分析' },
  { value: 10, label: '追跡' },
  { value: 20, label: '登攀' },
  { value: 20, label: '図書館' },
  { value: 25, label: '目星' },
  { value: 5, label: '鑑定' },
  { value: 20, label: '運転' },
  { value: 10, label: '機械修理' },
  { value: 1, label: '重機械操作' },
  { value: 5, label: '乗馬' },
  { value: 20, label: '水泳' },
  { value: 5, label: '芸術/制作' },
  { value: 1, label: '操縦' },
  { value: 20, label: '跳躍' },
  { value: 10, label: '電気修理' },
  { value: 10, label: 'ナビゲート' },
  { value: 5, label: '変装' },
  { value: 5, label: '言いくるめ' },
  { value: 10, label: '説得' },
  { value: 'edu', label: '母国語' },
  { value: 15, label: '威圧' },
  { value: 15, label: '魅惑' },
  { value: 1, label: '言語' },
  { value: 1, label: '医学' },
  { value: 5, label: 'オカルト' },
  { value: 0, label: 'クトゥルフ神話' },
  { value: 5, label: '経理' },
  { value: 1, label: '考古学' },
  { value: 5, label: 'コンピューター' },
  { value: 'options', label: '科学' },
  { value: 10, label: '心理学' },
  { value: 1, label: '人類学' },
  { value: 1, label: '電子工学' },
  { value: 10, label: '自然' },
  { value: 5, label: '法律' },
  { value: 5, label: '歴史' },
  { value: 10, label: 'サバイバル' },
  { value: 'else', label: 'その他' }
];

const detailOptions = {
  '近接戦闘': [{ value: 15, label: '<斧>' }, { value: 25, label: '<格闘>' }, { value: 15, label: '<絞殺ひも>' }, { value: 10, label: '<チェーンソー>' }, { value: 20, label: '<刀剣>' }, { value: 10, label: '<フレイル>' }, { value: 5, label: '<むち>' }, { value: 20, label: '<槍>' }],
  '射撃': [{ value: 10, label: '<火炎放射器>' }, { value: 20, label: '<拳銃>' }, { value: 15, label: '<サブマシンガン>' }, { value: 10, label: '<重火器>' }, { value: 15, label: '<マシンガン>' }, { value: 15, label: '<弓>' }, { value: 25, label: '<ライフル/ショットガン>' }],
  '科学': [{ value: 1, label: '<暗号学>' }, { value: 1, label: '<化学>' }, { value: 1, label: '<気象学>' }, { value: 1, label: '<工学>' }, { value: 1, label: '<植物学>' }, { value: 10, label: '<数学>' }, { value: 1, label: '<生物学>' }, { value: 1, label: '<地質学>' }, { value: 1, label: '<天文学>' }, { value: 1, label: '<動物学>' }, { value: 1, label: '<物理学>' }, { value: 1, label: '<法医学>' }, { value: 1, label: '<薬学>' }],
};

const skillContainers = document.querySelectorAll('.skill-list');
const skillOptions = document.createDocumentFragment();
const skillsWithDetail = new Set(['近接戦闘', '射撃', '運転', '芸術/制作', '操縦', '母国語', '言語', '科学', 'サバイバル', 'その他']);
skillOptions.append(new Option('', ''));
skillList.forEach(({ value, label }) => skillOptions.append(new Option(label, value)));

function createNumberInput(Name) {
  const input = document.createElement('input');

  input.type = 'text';
  input.inputMode = 'text';
  input.className = 'text left mini with_bottom_border bigint-input ' + Name;

  return input;
}

function addSkillRow(container) {
  const row = document.createElement('div');
  row.className = 'skill-row';

  const select = document.createElement('select');
  select.className = 'text left mini with_bottom_border skill-select';
  select.append(skillOptions.cloneNode(true));

  const skillDetail = document.createElement('select');
  skillDetail.className = 'text left mini with_bottom_border skill-detail';
  skillDetail.style.display = 'none';
  skillDetail.style.zIndex = 2;
  skillDetail.append(new Option('', ''));

  const skillDetailelse = document.createElement('input');
  skillDetailelse.type = 'text';
  skillDetailelse.className = 'text left mini with_bottom_border skill-detail'
  skillDetailelse.style.display = 'none';
  skillDetailelse.style.zIndex = 1;

  const initialValue = createNumberInput('initial-value');
  initialValue.readOnly = true;

  const occupationPoints = createNumberInput('occupation-points');

  const interestPoints = createNumberInput('interest-points');

  const growthPoints = createNumberInput('growth-points');

  const totalValue = document.createElement('span');
  totalValue.className = 'text left mini with_bottom_border total-value';

  function updateDetailOptions(skillName) {
    skillDetail.replaceChildren(new Option());
    (detailOptions[skillName] || []).forEach(({ value, label }) => {
      skillDetail.appendChild(new Option(label, value));
    });
    if (select.value === 'options') skillDetail.appendChild(new Option('自由記述', 'else'));
    skillDetail.remove(0);
  }

  function changeskillDetail() {
    const isOther = skillsWithDetail.has(select.options[select.selectedIndex].textContent);
    select.classList.toggle('with-detail', isOther);
    if (select.value === 'options' && skillDetail.value === 'else') {
      skillDetail.selectedIndex = -1;
      skillDetail.classList.add('else');
      initialValue.value = '';
      skillDetailelse.style.display = '';
      skillDetailelse.value = '';
      setTimeout(() => { skillDetailelse.focus(); }, 50);
    }
    else if (isOther && select.value !== 'options' && select.value !== 'else') {
      skillDetail.style.display = 'none';
      skillDetail.classList.remove('else');
      skillDetailelse.style.display = ''
      setTimeout(() => { skillDetailelse.focus(); }, 50);
    }
    else if (isOther && skillDetail.value !== 'else' && select.value !== 'else') {
      skillDetail.style.display = '';
      skillDetail.classList.remove('else');
      skillDetailelse.style.display = 'none'
    }
    else if (select.value === 'else') {
      skillDetail.style.display = 'none';
      skillDetail.classList.remove('else');
      initialValue.value = '';
      skillDetailelse.style.display = ''
      setTimeout(() => { skillDetailelse.focus(); }, 50);
    }
    else {
      skillDetail.style.display = 'none';
      skillDetail.classList.remove('else');
      skillDetailelse.style.display = 'none'
    }
  }

  function updateTotal() {
    if (select.value === '') {
      initialValue.value = '';
      totalValue.textContent = '';
      return;
    }

    let initial;
    if (select.value === 'dex-half') {
      initial = has(statInputs.dex)
        ? (floorDiv(readBigInt(dex) ?? 0n, 2) > 100n ? 100n : floorDiv(readBigInt(dex) ?? 0n, 2)) : '';
    }
    else if (select.value === 'edu') {
      initial = has(statInputs.edu) ? ((readBigInt(edu) ?? 0n)> 100n ? 100n : (readBigInt(edu) ?? 0n)) : '';
    }
    else if (select.value === 'else') {
      initial = '';
    }
    else if (select.value === 'options') {
      initial = BigInt(skillDetail.value || '0');
    }
    else {
      initial = BigInt(select.value);
    }

    if (select.value === 'options' && skillDetail.selectedIndex === -1) {
      initialValue.readOnly = false;
    }
    else if (select.value === 'else') {
      initialValue.readOnly = false;
    }
    else {
      initialValue.value = initial === '' ? '' : formatBigInt(initial);
      initialValue.readOnly = true;
    }

    const exactInitial = initialValue.readOnly
      ? (typeof initial === 'bigint' ? initial : 0n)
      : bigIntOrZero(initialValue);
    const total =
      exactInitial +
      bigIntOrZero(occupationPoints) +
      bigIntOrZero(interestPoints) +
      bigIntOrZero(growthPoints);
    totalValue.textContent = formatBigInt(total);
  }

  select.addEventListener('change', () => {
    if (skillsWithDetail.has(select.options[select.selectedIndex].textContent)) updateDetailOptions(select.options[select.selectedIndex].textContent);
    changeskillDetail();
    updateTotal();
  });

  skillDetail.addEventListener('change', () => {
    changeskillDetail();
    updateTotal();
  });

  Object.values(statInputs).forEach(input => input.addEventListener('input', updateTotal));

  initialValue.addEventListener('input', updateTotal);
  occupationPoints.addEventListener('input', updateTotal);
  interestPoints.addEventListener('input', updateTotal);
  growthPoints.addEventListener('input', updateTotal);

  row.append(
    select,
    skillDetail,
    skillDetailelse,
    initialValue,
    occupationPoints,
    interestPoints,
    growthPoints,
    totalValue
  );

  container.appendChild(row);
}

skillContainers.forEach(container => {
  for (let i = 0; i < 10; i++) {
    addSkillRow(container, i);
  }
});

/* status */
function getOccupationTotal() {
  let total = 0n;
  document.querySelectorAll('.occupation-points').forEach(input => {
    total += bigIntOrZero(input);
  });
  return total;
}

function getInterestTotal() {
  let total = 0n;
  document.querySelectorAll('.interest-points').forEach(input => {
    total += bigIntOrZero(input);
  });
  return total;
}

const derived = Object.fromEntries(['luck', 'hp', 'mp', 'san', 'indefinite', 'idea', 'knowledge', 'mov', 'db', 'build', 'job-point', 'interest-point'].map(id => [id, document.getElementById(id)]));

function updateDerivedStats() {
  const values = Object.fromEntries(
    Object.entries(statInputs).map(([key, input]) => [key, readBigInt(input)])
  );
  const { str, con, pow, dex, siz, int, edu } = values;

  derived['hp'].value = con !== null && siz !== null
    ? formatBigInt((con + siz) / 10n) : '';

  derived['mp'].value = pow !== null
    ? formatBigInt(pow / 5n) : '';

  derived['san'].value = pow !== null
    ? formatBigInt(pow) + '/99' : '';
  derived['indefinite'].value = pow !== null
    ? formatBigInt(pow * 4n / 5n) : '';

  derived['idea'].value = int !== null ? formatBigInt(int) : '';
  derived['knowledge'].value = edu !== null ? formatBigInt(edu) : '';

  if (str !== null && dex !== null && siz !== null) {
    const mov = str < siz && dex < siz ? 7 : str > siz && dex > siz ? 9 : 8;
    derived['mov'].value = String(mov);
  } else {
    derived['mov'].value = '';
  }

  if (str !== null && siz !== null) {
    const total = str + siz;
    let db;
    let build;

    if (total <= 64n) {
      db = '−2';
      build = -2;
    } else if (total <= 84n) {
      db = '−1';
      build = -1;
    } else if (total <= 124n) {
      db = '0';
      build = 0;
    } else if (total <= 164n) {
      db = '+1D4';
      build = 1;
    } else if (total <= 204n) {
      db = '+1D6';
      build = 2;
    } else {
      const tier = (total - 125n) / 80n;
      db = `+${formatBigInt(tier)}D6`;
      build = tier + 1n;
    }

    derived['db'].value = db;
    derived['build'].value = formatBigInt(build);
  } else {
    derived['db'].value = '';
    derived['build'].value = '';
  }

  derived['job-point'].value = edu !== null
    ? formatRatio(getOccupationTotal(), edu * 4n) : '';

  derived['interest-point'].value = int !== null
    ? formatRatio(getInterestTotal(), int * 2n) : '';
}

Object.values(statInputs).forEach(input =>
  input.addEventListener('input', updateDerivedStats)
);

document.addEventListener('input', (event) => {
  if (event.target.classList.contains('occupation-points') || event.target.classList.contains('interest-points')) {
    updateDerivedStats();
  }
});

function updateLuck() {
  const roll = () => Math.floor(Math.random() * 6) + 1;
  derived['luck'].value =
    (roll() + roll() + roll()) * 5;
}

Object.values(statInputs).forEach(input => {
  input.addEventListener('change', updateLuck);
});

updateDerivedStats();

/* inport data */
const saveButton = document.getElementById('saveData');
const loadButton = document.getElementById('loadData');
const loadFile = document.getElementById('loadFile');

const imageToBase64 = () => imageData;

saveButton.addEventListener('click', () => {
  const data = {
    inputs: [],
    image: imageToBase64(),
    luck: derived['luck'].value
  };

  document.querySelectorAll('input, select').forEach(element => {
    if (element.type === 'file') return;

    data.inputs.push({
      tag: element.tagName,
      type: element.type || '',
      value: element.value,

      selectedText: element.tagName === 'SELECT' && element.selectedIndex >= 0 ? element.options[element.selectedIndex].textContent : null,

      display: element.style.display,
      className: element.className
    });
  });

  const json = JSON.stringify(data, null, 2);

  const blob = new Blob([json], { type: 'application/json' });

  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = 'data.json';
  link.click();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

loadButton.addEventListener('click', () => {
  loadFile.click();
});

loadFile.addEventListener('change', event => {
  const file = event.target.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = e => {
    try {
      const data = JSON.parse(e.target.result);

      const elements = Array.from(document.querySelectorAll('input, select')).filter(element => element.type !== 'file');

      data.inputs.forEach((item, index) => {
        const element = elements[index];
        if (!element) return;
        if (element.tagName === item.tag && element.type === item.type) {
          if (item.tag === 'SELECT') {
            if (item.selectedText == null) {
              element.selectedIndex = -1;
            }
            else {
              const index = Array.from(element.options).findIndex(
                option => option.textContent === item.selectedText
              );

              element.selectedIndex = index;
            }
          }
          else {
            element.value = item.value ?? '';
          }

          element.dispatchEvent(new Event('input', { bubbles: true }));
          element.dispatchEvent(new Event('change', { bubbles: true }));

        }

        if (item.display !== undefined) {
          element.style.display = item.display;
        }

        if (item.className !== undefined) {
          element.className = item.className;
        }

        document.querySelectorAll('.skill-row').forEach(row => {
          const select = row.querySelector('.skill-select');
          const detail = row.querySelector('.skill-detail');
          const detailElse = row.querySelector('.skill-detail[type="text"]');

          if (detailElse && detailElse.value !== '') {
            detailElse.style.display = '';
          }
        });
      });

      if (data.image) {
        imageData = data.image;
        image.onload = () => draw();
        image.src = imageData;
      }
      else {
        imageData = '';
        image.onload = null;
        image.removeAttribute('src');
        draw();
      }

      updateDerivedStats();

      if (data.luck !== undefined) {
        derived['luck'].value = data.luck;
      }

      data.inputs.forEach((item, index) => {
        const element = elements[index];
        if (element && ['luck', 'hp', 'mp', 'san', 'indefinite', 'idea', 'knowledge', 'mov', 'db', 'build'].includes(element.id)) {
          element.value = item.value;
        }
      });
    }
    catch (error) {
      alert('データの読み込みに失敗しました。');
      console.error(error);
    }
  };

  reader.readAsText(file);

  loadFile.value = '';
});

document.getElementById("saveImage").addEventListener("click", async () => {

  const canvas = await html2canvas(document.body, {
    scale: 2,
    backgroundColor: null,
    useCORS: true,
    allowTaint: false,

    height: 1110,

    scrollX: 0,
    scrollY: 0,

    onclone: (clonedDoc) => {

      clonedDoc.querySelectorAll(
        ".skill-row input.skill-detail"
      ).forEach(input => {
        if (input.value.trim() === "") {
          input.remove();
        }
      });

      clonedDoc.querySelectorAll(".skill-row").forEach(row => {
        const skillSelect = row.querySelector(".skill-select");

        if (!skillSelect || skillSelect.value.trim() === "") {
          row.style.display = "none";
        }
      });

      const originalSelects = document.querySelectorAll(".skill-row select");

      const clonedSelects = clonedDoc.querySelectorAll(".skill-row select");

      clonedSelects.forEach((select, index) => {
        const original = originalSelects[index];

        if (!original) return;

        const selectedText = original.options[original.selectedIndex]?.textContent || "";

        if (original.value.trim() === "" || selectedText.trim() === "") {
          select.remove();
          return;
        }

        const label = clonedDoc.createElement("div");

        label.textContent = selectedText;

        const style = getComputedStyle(select);

        [
          "position",
          "left",
          "top",
          "width",
          "height",
          "boxSizing",
          "margin",
          "padding",
          "fontFamily",
          "fontSize",
          "fontWeight",
          "lineHeight",
          "color",
          "textAlign",
          "transform",
          "backgroundColor",
          "border",
          "borderBottom"
        ].forEach(property => {
          label.style[property] = style[property];
        });

        label.style.display = "flex";
        label.style.alignItems = "center";
        label.style.whiteSpace = "nowrap";
        label.style.overflow = "hidden";

        select.replaceWith(label);


      });

      clonedDoc.querySelectorAll(
        ".skill-row input.skill-detail[type='text']"
      ).forEach(input => {
        const label = clonedDoc.createElement("div");
        label.textContent = input.value;

        const style = getComputedStyle(input);

        [
          "position",
          "left",
          "top",
          "width",
          "height",
          "boxSizing",
          "margin",
          "fontFamily",
          "fontSize",
          "fontWeight",
          "lineHeight",
          "color",
          "textAlign",
          "transform",
          "backgroundColor",
          "border",
          "borderBottom"
        ].forEach(property => {
          label.style[property] = style[property];
        });

        label.style.padding = "2px 4px";
        label.style.display = "flex";
        label.style.alignItems = "center";
        label.style.whiteSpace = "nowrap";
        label.style.overflow = "hidden";

        input.replaceWith(label);
      });

      const skillValueFields = clonedDoc.querySelectorAll(
        ".skill-row input.initial-value, .skill-row input.occupation-points, .skill-row input.interest-points, .skill-row input.growth-points, .skill-row .total-value"
      );

      skillValueFields.forEach(field => {
        const label = clonedDoc.createElement("div");
        label.textContent = field.tagName === "INPUT" ? field.value : field.textContent;

        const style = getComputedStyle(field);
        [
          "position",
          "left",
          "top",
          "width",
          "height",
          "boxSizing",
          "margin",
          "fontFamily",
          "fontSize",
          "fontWeight",
          "color",
          "textAlign",
          "transform",
          "backgroundColor",
          "border",
          "borderBottom"
        ].forEach(property => {
          label.style[property] = style[property];
        });

        label.style.display = "flex";
        label.style.alignItems = "center";
        label.style.justifyContent = "flex-start";
        label.style.padding = "0 4px";
        label.style.lineHeight = "24px";
        label.style.whiteSpace = "nowrap";
        label.style.overflow = "hidden";
        label.style.fontFamily = '"M PLUS 1p", monospace';

        field.replaceWith(label);
      });

    }
  });
  const link = document.createElement("a");
  link.download = "キャラシ.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});
