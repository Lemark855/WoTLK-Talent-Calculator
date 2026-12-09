const MAX_POINTS = 71;
let pointsSpentTotal = 0;

// Estructura de datos de ejemplo (Paladín - Reprensión, primeras filas)
const classData = {
  name: "Paladín",
  trees: [
    {
      name: "Reprensión",
      points: 0,
      talents: [
        // row: 0 a 10 (cada fila pide row * 5 puntos), col: 0 a 3
        { id: "deflection", name: "Desvío", row: 0, col: 1, max: 5, current: 0 },
        { id: "benediction", name: "Bendición", row: 0, col: 2, max: 5, current: 0 },
        { id: "imp_judg", name: "Sentencia Mej.", row: 1, col: 0, max: 2, current: 0 },
        { id: "heart_crusader", name: "Corazón Cruzado", row: 1, col: 1, max: 3, current: 0 },
        { id: "imp_boa", name: "Bend. Poderío Mej.", row: 1, col: 2, max: 2, current: 0 },
        { id: "vindication", name: "Vindicación", row: 2, col: 0, max: 2, current: 0 },
        { id: "conviction", name: "Convicción", row: 2, col: 1, max: 5, current: 0 },
        { id: "seal_command", name: "Sello de Orden", row: 2, col: 2, max: 1, current: 0, reqId: "heart_crusader" }
      ]
    }
  ]
};

function render() {
  const container = document.getElementById("trees-container");
  container.innerHTML = "";

  document.getElementById("points-left").textContent = MAX_POINTS - pointsSpentTotal;
  document.getElementById("req-level").textContent = pointsSpentTotal === 0 ? 10 : pointsSpentTotal + 9;

  classData.trees.forEach((tree, treeIndex) => {
    const treeDiv = document.createElement("div");
    treeDiv.className = "talent-tree";
    treeDiv.innerHTML = `<h3>${tree.name} (${tree.points})</h3>`;

    const grid = document.createElement("div");
    grid.className = "tree-grid";

    // Renderizar cuadrícula de 4 columnas x 4 filas de ejemplo (en 3.3.5a son 11 filas)
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        const talent = tree.talents.find(t => t.row === r && t.col === c);
        const cell = document.createElement("div");

        if (talent) {
          cell.className = "talent-node";
          const canUnlock = tree.points >= talent.row * 5 && checkDependency(tree, talent);
          
          if (talent.current === talent.max) cell.classList.add("maxed");
          else if (canUnlock && pointsSpentTotal < MAX_POINTS) cell.classList.add("available");

          cell.innerHTML = `
            <span>${talent.name.substring(0, 6)}</span>
            <span class="talent-points">${talent.current}/${talent.max}</span>
          `;

          // Clic izquierdo: sumar punto
          cell.onclick = () => addPoint(tree, talent);
          // Clic derecho: restar punto
          cell.oncontextmenu = (e) => {
            e.preventDefault();
            removePoint(tree, talent);
          };
        }
        grid.appendChild(cell);
      }
    }

    treeDiv.appendChild(grid);
    container.appendChild(treeDiv);
  });
}

function checkDependency(tree, talent) {
  if (!talent.reqId) return true;
  const reqTalent = tree.talents.find(t => t.id === talent.reqId);
  return reqTalent && reqTalent.current === reqTalent.max;
}

function addPoint(tree, talent) {
  if (pointsSpentTotal >= MAX_POINTS) return;
  if (talent.current >= talent.max) return;
  if (tree.points < talent.row * 5) return;
  if (!checkDependency(tree, talent)) return;

  talent.current++;
  tree.points++;
  pointsSpentTotal++;
  render();
}

function removePoint(tree, talent) {
  if (talent.current <= 0) return;

  // Verificar que quitar el punto no rompa requisitos de filas inferiores ni dependencias
  talent.current--;
  tree.points--;
  pointsSpentTotal--;

  if (!isTreeValid(tree)) {
    talent.current++;
    tree.points++;
    pointsSpentTotal++;
    return;
  }
  render();
}

function isTreeValid(tree) {
  let accumulated = 0;
  for (let r = 0; r <= 10; r++) {
    const rowTalents = tree.talents.filter(t => t.row === r);
    const rowPoints = rowTalents.reduce((sum, t) => sum + t.current, 0);
    if (rowPoints > 0 && accumulated < r * 5) return false;
    for (const t of rowTalents) {
      if (t.current > 0 && !checkDependency(tree, t)) return false;
    }
    accumulated += rowPoints;
  }
  return true;
}

document.getElementById("reset-btn").onclick = () => {
  pointsSpentTotal = 0;
  classData.trees.forEach(tree => {
    tree.points = 0;
    tree.talents.forEach(t => t.current = 0);
  });
  render();
};

render();