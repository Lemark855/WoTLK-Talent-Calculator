const MAX_POINTS = 71;
let pointsSpentTotal = 0;
let isRemoveMode = false;
let currentClassKey = "paladin";

const CLASSES = {
  warrior: {
    name: "Guerrero",
    color: "#C79C6E",
    trees: [
      { name: "Armas", points: 0, talents: [
        { id: "w_hs", name: "Golpe Heroico", row: 0, col: 0, max: 3, current: 0 },
        { id: "w_def", name: "Desvío", row: 0, col: 1, max: 5, current: 0 },
        { id: "w_rend", name: "Desgarrar Mej.", row: 0, col: 2, max: 2, current: 0 }
      ]},
      { name: "Furia", points: 0, talents: [
        { id: "w_arm", name: "Armado Dientes", row: 0, col: 0, max: 3, current: 0 },
        { id: "w_boom", name: "Voz Retumbante", row: 0, col: 1, max: 2, current: 0 },
        { id: "w_cruel", name: "Crueldad", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Protección", points: 0, talents: [
        { id: "w_br", name: "Ira Sangrienta", row: 0, col: 0, max: 2, current: 0 },
        { id: "w_spec", name: "Especializ. Escudos", row: 0, col: 1, max: 5, current: 0 }
      ]}
    ]
  },
  paladin: {
    name: "Paladín",
    color: "#F58CBA",
    trees: [
      { name: "Sagrado", points: 0, talents: [
        { id: "p_foco", name: "Foco Espiritual", row: 0, col: 1, max: 5, current: 0 },
        { id: "p_sello", name: "Sellos Puros", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Protección", points: 0, talents: [
        { id: "p_div", name: "Fuerza Divina", row: 0, col: 1, max: 5, current: 0 },
        { id: "p_antic", name: "Anticipación", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Reprensión", points: 0, talents: [
        { id: "deflection", name: "Desvío", row: 0, col: 1, max: 5, current: 0 },
        { id: "benediction", name: "Bendición", row: 0, col: 2, max: 5, current: 0 },
        { id: "imp_judg", name: "Sentencia Mej.", row: 1, col: 0, max: 2, current: 0 },
        { id: "heart_crusader", name: "Corazón Cruzado", row: 1, col: 1, max: 3, current: 0 },
        { id: "seal_command", name: "Sello Orden", row: 2, col: 2, max: 1, current: 0, reqId: "heart_crusader" }
      ]}
    ]
  },
  hunter: {
    name: "Cazador",
    color: "#ABD473",
    trees: [
      { name: "Bestias", points: 0, talents: [
        { id: "h_hawk", name: "Halcón Mej.", row: 0, col: 1, max: 5, current: 0 },
        { id: "h_end", name: "Entren. Robustez", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Puntería", points: 0, talents: [
        { id: "h_conc", name: "Disparo Conmoc.", row: 0, col: 0, max: 2, current: 0 },
        { id: "h_focus", name: "Puntería Focaliz.", row: 0, col: 1, max: 3, current: 0 },
        { id: "h_lethal", name: "Disparos Letales", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Supervivencia", points: 0, talents: [
        { id: "h_track", name: "Rastreo Mej.", row: 0, col: 0, max: 5, current: 0 },
        { id: "h_hawk_eye", name: "Ojo de Halcón", row: 0, col: 1, max: 3, current: 0 }
      ]}
    ]
  },
  rogue: {
    name: "Pícaro",
    color: "#FFF569",
    trees: [
      { name: "Asesinato", points: 0, talents: [
        { id: "r_evisc", name: "Eviscerar Mej.", row: 0, col: 0, max: 3, current: 0 },
        { id: "r_rem", name: "Ataques Despiad.", row: 0, col: 1, max: 2, current: 0 },
        { id: "r_malice", name: "Malicia", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Combate", points: 0, talents: [
        { id: "r_gouge", name: "Gubia Mej.", row: 0, col: 0, max: 3, current: 0 },
        { id: "r_ss", name: "Golpe Sinies. Mej.", row: 0, col: 1, max: 2, current: 0 },
        { id: "r_dual", name: "Especializ. Doble", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Sutileza", points: 0, talents: [
        { id: "r_rel", name: "Golpes Implacab.", row: 0, col: 0, max: 5, current: 0 },
        { id: "r_dec", name: "Maestro Engaño", row: 0, col: 1, max: 3, current: 0 }
      ]}
    ]
  },
  priest: {
    name: "Sacerdote",
    color: "#FFFFFF",
    trees: [
      { name: "Disciplina", points: 0, talents: [
        { id: "pr_unb", name: "Voluntad Inqueb.", row: 0, col: 1, max: 5, current: 0 },
        { id: "pr_twin", name: "Disciplinas Gem.", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Sagrado", points: 0, talents: [
        { id: "pr_focus", name: "Enfoque Sanación", row: 0, col: 0, max: 2, current: 0 },
        { id: "pr_renew", name: "Renovar Mej.", row: 0, col: 1, max: 3, current: 0 }
      ]},
      { name: "Sombras", points: 0, talents: [
        { id: "pr_tap", name: "Transfusión Espíritu", row: 0, col: 0, max: 3, current: 0 },
        { id: "pr_dark", name: "Oscuridad", row: 0, col: 2, max: 5, current: 0 }
      ]}
    ]
  },
  dk: {
    name: "Caballero de la Muerte",
    color: "#C41F3B",
    trees: [
      { name: "Sangre", points: 0, talents: [
        { id: "dk_butch", name: "Carnicería", row: 0, col: 0, max: 2, current: 0 },
        { id: "dk_subv", name: "Subversión", row: 0, col: 1, max: 3, current: 0 },
        { id: "dk_blade", name: "Barrera de Filos", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Escarcha", points: 0, talents: [
        { id: "dk_imp", name: "Toque Helado Mej.", row: 0, col: 0, max: 3, current: 0 },
        { id: "dk_runic", name: "Maestría Poder", row: 0, col: 1, max: 2, current: 0 },
        { id: "dk_tough", name: "Consistencia", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Profano", points: 0, talents: [
        { id: "dk_vir", name: "Golpes Virulentos", row: 0, col: 0, max: 2, current: 0 },
        { id: "dk_vic", name: "Golpes Sañosos", row: 0, col: 1, max: 2, current: 0 },
        { id: "dk_virul", name: "Virulencia", row: 0, col: 2, max: 3, current: 0 }
      ]}
    ]
  },
  shaman: {
    name: "Chamán",
    color: "#0070DE",
    trees: [
      { name: "Elemental", points: 0, talents: [
        { id: "s_conv", name: "Convección", row: 0, col: 1, max: 5, current: 0 },
        { id: "s_conc", name: "Conmoción", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Mejora", points: 0, talents: [
        { id: "s_know", name: "Conoc. Ancestral", row: 0, col: 1, max: 5, current: 0 },
        { id: "s_thund", name: "Golpes Atronad.", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Restauración", points: 0, talents: [
        { id: "s_hw", name: "Ola Sanación Mej.", row: 0, col: 1, max: 5, current: 0 },
        { id: "s_tot", name: "Enfoque Totémico", row: 0, col: 2, max: 5, current: 0 }
      ]}
    ]
  },
  mage: {
    name: "Mago",
    color: "#69CCF0",
    trees: [
      { name: "Arcano", points: 0, talents: [
        { id: "m_sub", name: "Sutileza Arcana", row: 0, col: 0, max: 2, current: 0 },
        { id: "m_focus", name: "Enfoque Arcano", row: 0, col: 1, max: 3, current: 0 },
        { id: "m_stab", name: "Estabilidad Arcana", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Fuego", points: 0, talents: [
        { id: "m_fb", name: "Bola Fuego Mej.", row: 0, col: 0, max: 5, current: 0 },
        { id: "m_inc", name: "Incineración", row: 0, col: 1, max: 3, current: 0 }
      ]},
      { name: "Escarcha", points: 0, talents: [
        { id: "m_bite", name: "Mordedura Escarcha", row: 0, col: 0, max: 3, current: 0 },
        { id: "m_frb", name: "Descarga Esc. Mej.", row: 0, col: 1, max: 5, current: 0 }
      ]}
    ]
  },
  warlock: {
    name: "Brujo",
    color: "#9482C9",
    trees: [
      { name: "Aflicción", points: 0, talents: [
        { id: "wl_supp", name: "Supresión", row: 0, col: 1, max: 3, current: 0 },
        { id: "wl_corr", name: "Corrupción Mej.", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Demonología", points: 0, talents: [
        { id: "wl_hs", name: "Piedra Salud Mej.", row: 0, col: 0, max: 2, current: 0 },
        { id: "wl_imp", name: "Diablillo Mej.", row: 0, col: 1, max: 3, current: 0 },
        { id: "wl_hug", name: "Abrazo Demoníaco", row: 0, col: 2, max: 3, current: 0 }
      ]},
      { name: "Destrucción", points: 0, talents: [
        { id: "wl_sb", name: "Descarga Somb. Mej.", row: 0, col: 1, max: 5, current: 0 },
        { id: "wl_bane", name: "Aterrar", row: 0, col: 2, max: 5, current: 0 }
      ]}
    ]
  },
  druid: {
    name: "Druida",
    color: "#FF7D0A",
    trees: [
      { name: "Equilibrio", points: 0, talents: [
        { id: "d_star", name: "Cólera Estelar", row: 0, col: 1, max: 5, current: 0 },
        { id: "d_gen", name: "Génesis", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Combate Feral", points: 0, talents: [
        { id: "d_fer", name: "Ferocidad", row: 0, col: 1, max: 5, current: 0 },
        { id: "d_agg", name: "Agresión Feral", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Restauración", points: 0, talents: [
        { id: "d_motw", name: "Marca Salvaje Mej.", row: 0, col: 0, max: 2, current: 0 },
        { id: "d_foc", name: "Enfoque Naturaleza", row: 0, col: 1, max: 3, current: 0 }
      ]}
    ]
  }
};

function renderClassSelector() {
  const selector = document.getElementById("class-selector");
  selector.innerHTML = "";

  Object.keys(CLASSES).forEach((key) => {
    const cls = CLASSES[key];
    const btn = document.createElement("button");
    btn.className = "class-btn" + (key === currentClassKey ? " active" : "");
    btn.textContent = cls.name;
    btn.style.borderColor = cls.color;
    if (key === currentClassKey) {
      btn.style.color = cls.color;
    }

    btn.onclick = () => {
      if (currentClassKey !== key) {
        currentClassKey = key;
        resetTalents();
        renderClassSelector();
        render();
      }
    };
    selector.appendChild(btn);
  });
}

const modeBtn = document.getElementById("mode-btn");
modeBtn.onclick = () => {
  isRemoveMode = !isRemoveMode;
  modeBtn.textContent = isRemoveMode ? "- Restar" : "+ Sumar";
  modeBtn.className = isRemoveMode ? "mode-remove" : "mode-add";
};

function render() {
  const container = document.getElementById("trees-container");

  container.innerHTML = "";
const currentClass = CLASSES[currentClassKey];
document.getElementById("points-left").textContent = MAX_POINTS - pointsSpentTotal;
document.getElementById("req-level").textContent = pointsSpentTotal === 0 ? 10 : pointsSpentTotal + 9;
currentClass.trees.forEach((tree) => {
const treeDiv = document.createElement("div");
treeDiv.className = "talent-tree";
treeDiv.innerHTML = <h3 style="color: ${currentClass.color}">${tree.name} (${tree.points})</h3>;
const grid = document.createElement("div");
grid.className = "tree-grid";
// Calcula dinámicamente cuántas filas mostrar según los talentos cargados (hasta 11)
const maxRow = Math.max(3, ...tree.talents.map(t => t.row));
for (let r = 0; r <= maxRow; r++) {
for (let c = 0; c < 4; c++) {
const talent = tree.talents.find(t => t.row === r && t.col === c);
const cell = document.createElement("div");
if (talent) {
cell.className = "talent-node";
const canUnlock = tree.points >= talent.row * 5 && checkDependency(tree, talent);
if (talent.current === talent.max) cell.classList.add("maxed");
else if (canUnlock && pointsSpentTotal < MAX_POINTS) cell.classList.add("available");
cell.innerHTML = <span>${talent.name}</span> <span class="talent-points">${talent.current}/${talent.max}</span>;
cell.onclick = () => {
if (isRemoveMode) removePoint(tree, talent);
else addPoint(tree, talent);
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
function resetTalents() {
pointsSpentTotal = 0;
Object.values(CLASSES).forEach(cls => {
cls.trees.forEach(tree => {
tree.points = 0;
tree.talents.forEach(t => t.current = 0);
});
});
}
document.getElementById("reset-btn").onclick = () => {
resetTalents();
render();
};
renderClassSelector();
render();
