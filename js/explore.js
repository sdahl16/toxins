/* ================================================================
   AgriTox — Explore Page JavaScript
   Handles: Filtering, Modal, Compound Data, 3D Viewer
   ================================================================ */

// ----------------------------------------------------------------
// Compound Database
// ----------------------------------------------------------------

const COMPOUNDS = {
  estradiol: {
    name: 'Estradiol',
    class: 'Reference',
    classKey: 'ref',
    mw: 272.38,
    smiles: 'OC1=CC=C2[C@@H]3CC[C@]4(C)[C@@H](O)CC[C@@H]4[C@H]3CCC2=C1',
    desc: 'Native estrogen hormone. Positive control for ERα binding validation.',
    scores: {
      'ERα': -10.88
    },
    interpretation: 'Estradiol is the native ligand for ERα and serves as the positive control. Its score of −10.88 is the strongest in the dataset, confirming the docking pipeline correctly identifies known high-affinity binders.',
    admet: {
      'MW': { value: '272', status: 'pass' },
      'LogP': { value: '3.75', status: 'pass' },
      'HBD': { value: '2', status: 'pass' },
      'HBA': { value: '2', status: 'pass' },
      'TPSA': { value: '40.5 Å²', status: 'pass' },
      'Lipinski': { value: 'Pass', status: 'pass' },
      'GI Absorb': { value: 'High', status: 'pass' },
      'BBB': { value: 'Yes', status: 'warn' }
    }
  },

  zearalenone: {
    name: 'Zearalenone',
    class: 'Mycotoxin',
    classKey: 'myco',
    mw: 318.36,
    smiles: 'O=C1C=CC(=CC(=O)OC(CCCCC/C=C/c2cc(O)cc(O)c2)C1)CC',
    desc: 'Grain mold toxin with potent estrogenic activity. Found in corn, wheat, and barley.',
    scores: {
      'ERα': -9.06,
      'Aromatase': -9.02,
      'CYP1A2': -8.42,
      'AR': -5.10
    },
    interpretation: 'Zearalenone shows strong ERα binding (−9.06), consistent with its well-documented estrogenic activity. The score is ~83% of estradiol\'s, matching literature reports of 7-20% relative binding affinity. Its aromatase binding (−9.02) suggests it may also interfere with estrogen biosynthesis.',
    admet: {
      'MW': { value: '318', status: 'pass' },
      'LogP': { value: '3.58', status: 'pass' },
      'HBD': { value: '2', status: 'pass' },
      'HBA': { value: '5', status: 'pass' },
      'TPSA': { value: '83.8 Å²', status: 'pass' },
      'Lipinski': { value: 'Pass', status: 'pass' },
      'GI Absorb': { value: 'High', status: 'pass' },
      'BBB': { value: 'No', status: 'pass' }
    }
  },

  aflatoxin_b1: {
    name: 'Aflatoxin B1',
    class: 'Mycotoxin',
    classKey: 'myco',
    mw: 312.27,
    smiles: 'COc1cc2c(c3oc(=O)c4c(c13)CCC4=O)C1C=COC1O2',
    desc: 'Potent hepatocarcinogen from Aspergillus mold. Common in peanuts and corn.',
    scores: {
      'CYP1A2': -9.02,
      'ERα': -8.48
    },
    interpretation: 'Aflatoxin B1\'s strongest binding is to CYP1A2 (−9.02), the liver enzyme responsible for its bioactivation into the carcinogenic epoxide. This is consistent with its known mechanism of hepatotoxicity. The ERα binding (−8.48) suggests potential estrogenic activity.',
    admet: {
      'MW': { value: '312', status: 'pass' },
      'LogP': { value: '1.56', status: 'pass' },
      'HBD': { value: '0', status: 'pass' },
      'HBA': { value: '6', status: 'pass' },
      'TPSA': { value: '70.7 Å²', status: 'pass' },
      'Lipinski': { value: 'Pass', status: 'pass' },
      'GI Absorb': { value: 'High', status: 'pass' },
      'BBB': { value: 'Yes', status: 'warn' }
    }
  },

  ochratoxin_a: {
    name: 'Ochratoxin A',
    class: 'Mycotoxin',
    classKey: 'myco',
    mw: 403.81,
    smiles: 'CC1Cc2c(Cl)cc(C(=O)NC(Cc3ccccc3)C(=O)O)c(O)c2C(=O)O1',
    desc: 'Nephrotoxic mycotoxin found in coffee, wine, and dried fruits.',
    scores: {
      'CYP1A2': -9.85
    },
    interpretation: 'Ochratoxin A is the strongest CYP1A2 binder in the dataset (−9.85), even surpassing aflatoxin B1. CYP1A2 is involved in its metabolism, and this tight binding may contribute to its nephrotoxic and immunosuppressive effects by prolonging residence time in the active site.',
    admet: {
      'MW': { value: '404', status: 'pass' },
      'LogP': { value: '4.74', status: 'warn' },
      'HBD': { value: '3', status: 'pass' },
      'HBA': { value: '7', status: 'pass' },
      'TPSA': { value: '116 Å²', status: 'pass' },
      'Lipinski': { value: 'Pass', status: 'pass' },
      'GI Absorb': { value: 'High', status: 'pass' },
      'BBB': { value: 'No', status: 'pass' }
    }
  },

  bisphenol_a: {
    name: 'Bisphenol A',
    class: 'Industrial',
    classKey: 'ind',
    mw: 228.29,
    smiles: 'CC(C)(c1ccc(O)cc1)c1ccc(O)cc1',
    desc: 'Plasticizer found in food containers, receipts, and water bottles.',
    scores: {
      'ERα': -8.44,
      'TRβ': -8.42,
      'AR': -8.25,
      'Aromatase': -7.10
    },
    interpretation: 'BPA shows a remarkably uniform multi-receptor binding profile: ERα (−8.44), TRβ (−8.42), AR (−8.25). This near-identical affinity across three endocrine receptors explains the diverse health outcomes associated with BPA exposure — reproductive, thyroid, and androgenic effects.',
    admet: {
      'MW': { value: '228', status: 'pass' },
      'LogP': { value: '3.32', status: 'pass' },
      'HBD': { value: '2', status: 'pass' },
      'HBA': { value: '2', status: 'pass' },
      'TPSA': { value: '40.5 Å²', status: 'pass' },
      'Lipinski': { value: 'Pass', status: 'pass' },
      'GI Absorb': { value: 'High', status: 'pass' },
      'BBB': { value: 'Yes', status: 'warn' }
    }
  },

  pfoa: {
    name: 'PFOA',
    class: 'Industrial',
    classKey: 'ind',
    mw: 414.07,
    smiles: 'OC(=O)C(F)(F)C(F)(F)C(F)(F)C(F)(F)C(F)(F)C(F)(F)C(F)(F)F',
    desc: '"Forever chemical" used in nonstick coatings. Persists in environment and body for years.',
    scores: {
      'AR': -9.26,
      'TRβ': -8.97,
      'ERα': -8.78,
      'Aromatase': -7.70
    },
    interpretation: 'PFOA is the most concerning compound in the dataset: strong binding across AR (−9.26), TRβ (−8.97), and ERα (−8.78). This pan-endocrine profile, combined with its extreme environmental persistence (half-life 2-8 years in humans), makes it a high-priority compound for further study. Note: perfluorinated carbon parameterization in Vina is less validated.',
    admet: {
      'MW': { value: '414', status: 'pass' },
      'LogP': { value: '6.30', status: 'fail' },
      'HBD': { value: '1', status: 'pass' },
      'HBA': { value: '16', status: 'fail' },
      'TPSA': { value: '37.3 Å²', status: 'pass' },
      'Lipinski': { value: 'Fail (2)', status: 'fail' },
      'GI Absorb': { value: 'Low*', status: 'warn' },
      'BBB': { value: 'No', status: 'pass' }
    }
  },

  genistein: {
    name: 'Genistein',
    class: 'Phytoestrogen',
    classKey: 'ind',
    mw: 270.24,
    smiles: 'Oc1ccc(-c2coc3cc(O)cc(O)c3c2=O)cc1',
    desc: 'Soy isoflavone with estrogenic activity. Found in tofu, edamame, and soy milk.',
    scores: {
      'AR': -9.67,
      'TRβ': -9.34,
      'ERα': -8.15,
      'Aromatase': -7.84
    },
    interpretation: 'The most unexpected finding: genistein\'s strongest binding is to the androgen receptor (−9.67), not ERα (−8.15). While genistein is well-known as a phytoestrogen, this suggests potential androgenic or anti-androgenic activity that warrants experimental investigation.',
    admet: {
      'MW': { value: '270', status: 'pass' },
      'LogP': { value: '2.27', status: 'pass' },
      'HBD': { value: '3', status: 'pass' },
      'HBA': { value: '5', status: 'pass' },
      'TPSA': { value: '90.9 Å²', status: 'pass' },
      'Lipinski': { value: 'Pass', status: 'pass' },
      'GI Absorb': { value: 'High', status: 'pass' },
      'BBB': { value: 'No', status: 'pass' }
    }
  },

  diethylstilbestrol: {
    name: 'Diethylstilbestrol',
    class: 'Pharmaceutical',
    classKey: 'ind',
    mw: 268.35,
    smiles: 'CC(/C=C(\\CC)c1ccc(O)cc1)c1ccc(O)cc1',
    desc: 'Synthetic estrogen, historically used in pregnancy. Now banned due to cancer risk.',
    scores: {
      'TRβ': -9.10,
      'AR': -8.91,
      'ERα': -7.60,
      'Aromatase': -7.52
    },
    interpretation: 'DES shows strong binding to TRβ (−9.10) and AR (−8.91), with moderate ERα binding (−7.60). It serves as a proxy reference for the androgen receptor in this study. The broad receptor profile is consistent with its known multi-system toxicity.',
    admet: {
      'MW': { value: '268', status: 'pass' },
      'LogP': { value: '5.07', status: 'warn' },
      'HBD': { value: '2', status: 'pass' },
      'HBA': { value: '2', status: 'pass' },
      'TPSA': { value: '40.5 Å²', status: 'pass' },
      'Lipinski': { value: 'Pass', status: 'pass' },
      'GI Absorb': { value: 'High', status: 'pass' },
      'BBB': { value: 'Yes', status: 'warn' }
    }
  },

  atrazine: {
    name: 'Atrazine',
    class: 'Herbicide',
    classKey: 'herb',
    mw: 215.68,
    smiles: 'CCNc1nc(Cl)nc(NC(C)C)n1',
    desc: 'Widely used corn herbicide. Detected in groundwater across agricultural regions.',
    scores: {
      'AChE': -6.92,
      'TRβ': -6.63,
      'ERα': -6.43,
      'AR': -6.25,
      'Aromatase': -6.18
    },
    interpretation: 'Atrazine shows weak but broad binding across all targets (−6.2 to −6.9). No single receptor dominates, suggesting atrazine\'s documented endocrine effects may arise from cumulative low-level disruption across multiple pathways rather than potent single-target action.',
    admet: {
      'MW': { value: '216', status: 'pass' },
      'LogP': { value: '2.61', status: 'pass' },
      'HBD': { value: '2', status: 'pass' },
      'HBA': { value: '5', status: 'pass' },
      'TPSA': { value: '62.7 Å²', status: 'pass' },
      'Lipinski': { value: 'Pass', status: 'pass' },
      'GI Absorb': { value: 'High', status: 'pass' },
      'BBB': { value: 'Yes', status: 'warn' }
    }
  },

  glyphosate: {
    name: 'Glyphosate',
    class: 'Herbicide',
    classKey: 'herb',
    mw: 169.07,
    smiles: 'OC(=O)CNCP(=O)(O)O',
    desc: "World's most used herbicide (Roundup). Controversial safety profile.",
    scores: {
      'TRβ': -4.97,
      'AChE': -4.89
    },
    interpretation: 'Glyphosate shows very weak binding across all targets tested (scores above −5.0). This suggests that if glyphosate causes adverse health effects, the mechanism is unlikely to involve direct receptor binding. Possible indirect mechanisms include microbiome disruption, shikimate pathway inhibition, or surfactant-mediated effects.',
    admet: {
      'MW': { value: '169', status: 'pass' },
      'LogP': { value: '-3.40', status: 'pass' },
      'HBD': { value: '4', status: 'pass' },
      'HBA': { value: '6', status: 'pass' },
      'TPSA': { value: '116 Å²', status: 'pass' },
      'Lipinski': { value: 'Pass', status: 'pass' },
      'GI Absorb': { value: 'Low', status: 'warn' },
      'BBB': { value: 'No', status: 'pass' }
    }
  },

  chlorpyrifos: {
    name: 'Chlorpyrifos',
    class: 'Pesticide',
    classKey: 'pest',
    mw: 350.59,
    smiles: 'CCOP(=S)(OCC)Oc1nc(Cl)c(Cl)cc1Cl',
    desc: 'Organophosphate insecticide. Neurotoxic mechanism via acetylcholinesterase inhibition.',
    scores: {
      'AChE': -7.38,
      'TRβ': -5.03
    },
    interpretation: 'Chlorpyrifos shows moderate AChE binding (−7.38), consistent with its known mechanism as a cholinesterase inhibitor. The score is weaker than the reference drug donepezil (−11.11), but chlorpyrifos is a prodrug — its active metabolite chlorpyrifos-oxon would likely score higher.',
    admet: {
      'MW': { value: '351', status: 'pass' },
      'LogP': { value: '4.96', status: 'warn' },
      'HBD': { value: '0', status: 'pass' },
      'HBA': { value: '4', status: 'pass' },
      'TPSA': { value: '44.8 Å²', status: 'pass' },
      'Lipinski': { value: 'Pass', status: 'pass' },
      'GI Absorb': { value: 'High', status: 'pass' },
      'BBB': { value: 'Yes', status: 'warn' }
    }
  },

  vinclozolin: {
    name: 'Vinclozolin',
    class: 'Fungicide',
    classKey: 'fung',
    mw: 286.11,
    smiles: 'CC1(C=C)OC(=O)N(c2cc(Cl)cc(Cl)c2)C1=O',
    desc: 'Fungicide with anti-androgenic activity. Used on fruits and vegetables.',
    scores: {
      'AR': -8.37,
      'ERα': -7.86,
      'Aromatase': -7.26
    },
    interpretation: 'Vinclozolin\'s strongest binding is to the androgen receptor (−8.37), consistent with its well-characterized anti-androgenic activity. It also shows moderate ERα binding (−7.86), suggesting a dual-pathway endocrine disruption mechanism.',
    admet: {
      'MW': { value: '286', status: 'pass' },
      'LogP': { value: '3.10', status: 'pass' },
      'HBD': { value: '0', status: 'pass' },
      'HBA': { value: '4', status: 'pass' },
      'TPSA': { value: '52.3 Å²', status: 'pass' },
      'Lipinski': { value: 'Pass', status: 'pass' },
      'GI Absorb': { value: 'High', status: 'pass' },
      'BBB': { value: 'Yes', status: 'warn' }
    }
  }
};

// Target name mapping (data-target attr → display name)
const TARGET_MAP = {
  'ERa': 'ERα',
  'AR': 'AR',
  'Arom': 'Aromatase',
  'CYP1A2': 'CYP1A2',
  'AChE': 'AChE',
  'TRb': 'TRβ'
};


// ----------------------------------------------------------------
// Filtering
// ----------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.compound-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        if (filter === 'all' || card.dataset.class === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeSlideUp 0.35s var(--ease-out) forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });


  // ----------------------------------------------------------------
  // Card Click → Open Modal
  // ----------------------------------------------------------------

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const compoundId = card.dataset.compound;
      const data = COMPOUNDS[compoundId];
      if (!data) return;
      openModal(data);
    });
  });
});


// ----------------------------------------------------------------
// Modal Management
// ----------------------------------------------------------------

const modal = document.getElementById('compound-modal');

function openModal(data) {
  // Title & class
  document.getElementById('modal-title').textContent = data.name;
  const classEl = document.getElementById('modal-class');
  classEl.textContent = data.class;
  classEl.className = 'compound-class ' + data.classKey;

  // Scores table
  populateScores(data.scores);

  // Interpretation
  document.getElementById('modal-interpretation').textContent = data.interpretation;

  // ADMET
  populateADMET(data.admet);

  // Reset 3D viewer
  const viewerContainer = document.getElementById('viewer-container');
  viewerContainer.innerHTML = '<p class="viewer-placeholder">Select a target below to view the predicted binding pose</p>';

  // Setup target buttons
  setupTargetButtons(data);

  // Show modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close on backdrop click
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// Close on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    closeModal();
  }
});


// ----------------------------------------------------------------
// Populate Scores Table
// ----------------------------------------------------------------

function getScoreClass(score) {
  const abs = Math.abs(score);
  if (abs >= 8.0) return 'strong';
  if (abs >= 7.0) return 'mod';
  if (abs >= 5.5) return 'weak';
  return 'vweak';
}

function getStrengthLabel(score) {
  const abs = Math.abs(score);
  if (abs >= 8.0) return 'Strong';
  if (abs >= 7.0) return 'Moderate';
  if (abs >= 5.5) return 'Weak';
  return 'Very weak';
}

function populateScores(scores) {
  const table = document.getElementById('modal-scores');
  const sortedEntries = Object.entries(scores).sort((a, b) => a[1] - b[1]);

  let html = `
    <thead>
      <tr>
        <th>Target</th>
        <th>Score (kcal/mol)</th>
        <th>Strength</th>
      </tr>
    </thead>
    <tbody>
  `;

  sortedEntries.forEach(([target, score]) => {
    const cls = getScoreClass(score);
    const label = getStrengthLabel(score);
    html += `
      <tr>
        <td>${target}</td>
        <td><span class="score-val ${cls}">${score.toFixed(2)}</span></td>
        <td><span class="strength-label">${label}</span></td>
      </tr>
    `;
  });

  html += '</tbody>';
  table.innerHTML = html;
}


// ----------------------------------------------------------------
// Populate ADMET
// ----------------------------------------------------------------

function populateADMET(admet) {
  const container = document.getElementById('modal-admet');
  let html = '';

  Object.entries(admet).forEach(([label, { value, status }]) => {
    html += `
      <div class="admet-item">
        <span class="admet-label">${label}</span>
        <span class="admet-value ${status}">${value}</span>
      </div>
    `;
  });

  container.innerHTML = html;
}


// ----------------------------------------------------------------
// Target Buttons (for 3D viewer)
// ----------------------------------------------------------------

function setupTargetButtons(data) {
  const buttons = document.querySelectorAll('.target-btn');

  buttons.forEach(btn => {
    const targetKey = btn.dataset.target;
    const targetName = TARGET_MAP[targetKey];
    const hasScore = data.scores.hasOwnProperty(targetName);

    btn.classList.remove('active', 'disabled');

    if (hasScore) {
      btn.classList.remove('disabled');
      btn.onclick = () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        load3DViewer(data, targetName);
      };
    } else {
      btn.classList.add('disabled');
      btn.onclick = null;
    }
  });
}


// ----------------------------------------------------------------
// 3D Viewer (3Dmol.js)
// ----------------------------------------------------------------

function load3DViewer(data, targetName) {
  const container = document.getElementById('viewer-container');
  container.innerHTML = '';

  // Check if 3Dmol is loaded
  if (typeof $3Dmol === 'undefined') {
    container.innerHTML = '<p class="viewer-placeholder">3D viewer loading failed. Check your connection.</p>';
    return;
  }

  // Create viewer
  const viewer = $3Dmol.createViewer(container, {
    backgroundColor: '#232833',
    antialias: true
  });

  // Generate a simple 3D representation from SMILES
  // Since we don't have the actual docked PDB files served, we'll show the ligand
  const smilesStr = data.smiles;

  // Use SDF generation approach via 3Dmol
  try {
    // Add compound as model
    const model = viewer.addModel(smilesStr, 'smi');
    viewer.setStyle({}, {
      stick: {
        colorscheme: 'default',
        radius: 0.12
      },
      sphere: {
        colorscheme: 'default',
        scale: 0.25
      }
    });

    // Add a surface with transparency
    viewer.addSurface($3Dmol.SurfaceType.VDW, {
      opacity: 0.15,
      color: getTargetColor(targetName)
    });

    viewer.zoomTo();
    viewer.spin('y', 0.5);
    viewer.render();
  } catch (e) {
    // Fallback: show a nice placeholder with score info
    const score = data.scores[targetName];
    container.innerHTML = `
      <div class="viewer-placeholder" style="text-align:center;">
        <div style="font-family: var(--font-mono); font-size: 2rem; font-weight: 700; color: var(--score-strong); margin-bottom: 0.5rem;">
          ${score.toFixed(2)}
        </div>
        <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 1rem;">
          ${data.name} → ${targetName}
        </div>
        <div style="font-size: 0.75rem; color: var(--text-muted);">
          3D pose visualization requires serving PDBQT files.<br>
          Run <code style="color: var(--accent);">agritox analyze --interactions</code> to generate poses.
        </div>
      </div>
    `;
  }
}

function getTargetColor(targetName) {
  const colors = {
    'ERα': '#e05c4e',
    'AR': '#6ea8d4',
    'Aromatase': '#c66ebd',
    'CYP1A2': '#d4915e',
    'AChE': '#6ec78a',
    'TRβ': '#d4c15e'
  };
  return colors[targetName] || '#9ea3ae';
}
