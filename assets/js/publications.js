// Add or edit publications here; both pages use the same records.
const publications = [
  {
    "id": "neural-abm",
    "selected": true,
    "category": "AI/ML",
    "categoryStyle": "ml",
    "vertical": true,
    "image": "assets/figures/publications/NeuralABM-vertical.png",
    "imageAlt": "Neural ABM workflow: ABM design, relaxation and pre-training, and fine-tuning on macro time series",
    "venue": "Under review · 2026",
    "year": 2026,
    "title": "Micro-Level Inductive Bias Enables Macro-Level Learning of Neural Agent-Based Models",
    "authors": "Matteo Tusoni, Aldo Glielmo, Andrea Coletta, Nicholas Bishop, Novella Bartolini, Anisoara Calinescu, Michael Wooldridge",
    "description": "Neural Agent-Based Models (Neural ABMs) can be trained on aggregate data to improve macro-level predictions and recover micro-level behavior.",
    "actions": [
      {
        "label": "Link",
        "url": "https://arxiv.org/abs/2612.18257"
      },
      {
        "url": "https://github.com/matteotusoni/Neural_ABM"
      }
    ],
    "citation": "@unpublished{tusoni2026neuralabm,\n title={Micro-Level Inductive Bias Enables Macro-Level Learning of Neural Agent-Based Models},\n author={Tusoni, Matteo and Glielmo, Aldo and Coletta, Andrea and Bishop, Nicholas and Bartolini, Novella and Calinescu, Anisoara and Wooldridge, Michael},\n note={Under review},\n year={2026}\n}"
  },
  {
    "id": "placy",
    "selected": true,
    "category": "AI/ML",
    "categoryStyle": "ml",
    "vertical": false,
    "image": "assets/figures/publications/Placy.png",
    "imageAlt": "Figure summarizing: Robust Causal Discovery in Real-World Time Series with Power-Laws",
    "venue": "ICML · 🏆 Spotlight · 2026",
    "year": 2026,
    "title": "Robust Causal Discovery in Real-World Time Series with Power-Laws",
    "authors": "Matteo Tusoni, Giuseppe Masi, Andrea Coletta, Aldo Glielmo, Viviana Arrigoni, Novella Bartolini",
    "description": "A robust causal discovery method leveraging power-law spectral features of time series to amplify causal signals.",
    "actions": [
      {
        "label": "Link",
        "url": "https://arxiv.org/abs/2507.12257"
      },
      {
        "url": "https://github.com/matteotusoni/PLACy"
      }
    ],
    "citation": "@InProceedings{pmlr-v306-tusoni26a,\n title = {Robust Causal Discovery in Real-World Time Series with Power-Laws},\n author = {Tusoni, Matteo and Masi, Giuseppe and Coletta, Andrea and Glielmo, Aldo and Arrigoni, Viviana and Bartolini, Novella},\n booktitle = {Proceedings of the 43rd International Conference on Machine Learning},\n pages = {122775--122807},\n year = {2026},\n editor = {Zhang, Tong and Dudik, Miroslav and Jaggi, Martin and Agarwal, Alekh and Li, Sharon and Schuurmans, Dale and Zhu, Jerry and Berkenkamp, Felix and Dong, Hanze and Bietti, Alberto},\n volume = {306},\n series = {Proceedings of Machine Learning Research},\n month = {06--11 Jul},\n publisher = {PMLR},\n pdf = {https://raw.githubusercontent.com/mlresearch/v306/main/assets/tusoni26a/tusoni26a.pdf},\n url = {https://proceedings.mlr.press/v306/tusoni26a.html},\n abstract = {Exploring causal relationships in stochastic time series is a challenging yet crucial task with a vast range of applications, including finance, economics, neuroscience, and climate science. Many algorithms for Causal Discovery (CD) have been proposed; however, they often exhibit a high sensitivity to noise, resulting in spurious causal inferences on real data. In this paper, we observe that the frequency spectra of many real-world time series follow a power-law distribution, notably due to an inherent self-organizing behavior. Leveraging this insight, we build a robust CD method based on the extraction of power-law spectral features that amplify genuine causal signals. Our method consistently outperforms state-of-the-art alternatives on both synthetic benchmarks and real-world datasets with known causal structures, demonstrating its robustness and practical relevance.}\n}"
  },
  {
    "id": "particle-reconstruction",
    "selected": false,
    "category": "AI/ML for Science",
    "categoryStyle": "science",
    "vertical": false,
    "image": "assets/figures/publications/Recontruction_particles.png",
    "imageAlt": "Figure summarizing: Reconstructing particles in jets using set transformer and hypergraph prediction networks",
    "venue": "European Physical Journal · 2023",
    "year": 2023,
    "title": "Reconstructing particles in jets using set transformer and hypergraph prediction networks",
    "authors": "Francesco Armando Di Bello, Etienne Dreyer, Sanmay Ganguly, Eilam Gross, Lukas Heinrich, Anna Ivina, Marumi Kado, Nilotpal Kakati, Lorenzo Santi, Jonathan Shlomi, Matteo Tusoni",
    "description": "Development of set-to-set neural architectures for particle reconstruction in fully simulated calorimeter events.",
    "actions": [
      {
        "label": "Link",
        "url": "https://link.springer.com/article/10.1140/epjc/s10052-023-11677-7"
      },
      {
        "url": "https://github.com/nilotpal09/hg-tspn-pflow"
      }
    ],
    "citation": "@article{dibello2023reconstructing,\n title={Reconstructing particles in jets using set transformer and hypergraph prediction networks},\n author={Di Bello, Francesco Armando and Dreyer, Etienne and Ganguly, Sanmay and Gross, Eilam and Heinrich, Lukas and Ivina, Anna and Kado, Marumi and Kakati, Nilotpal and Santi, Lorenzo and Shlomi, Jonathan and Tusoni, Matteo},\n journal={The European Physical Journal C},\n volume={83},\n number={7},\n pages={596},\n year={2023},\n publisher={Springer},\n doi={10.1140/epjc/s10052-023-11677-7}\n}"
  },
  {
    "id": "calorimeter-simulation",
    "selected": false,
    "category": "AI/ML for Science",
    "categoryStyle": "science",
    "vertical": false,
    "image": "assets/figures/publications/Calorimeter.png",
    "imageAlt": "Figure summarizing: Configurable calorimeter simulation for AI applications",
    "venue": "Machine Learning: Science and Technology · 2023",
    "year": 2023,
    "title": "Configurable calorimeter simulation for AI applications",
    "authors": "Anton Charkin-Gorbulin, Kyle Cranmer, Francesco Armando Di Bello, Etienne Dreyer, Sanmay Ganguly, Eilam Gross, Lukas Heinrich, Marumi Kado, Nilotpal Kakati, Patrick Rieck, Lorenzo Santi, Matteo Tusoni",
    "description": "A configurable calorimeter simulation supporting machine learning workflows in high-energy physics.",
    "actions": [
      {
        "label": "Link",
        "url": "https://iopscience.iop.org/article/10.1088/2632-2153/acf186"
      },
      {
        "url": "https://github.com/cocoa-hep/cocoa-hep"
      }
    ],
    "citation": "@article{Charkin-Gorbulin_2023,\n doi={10.1088/2632-2153/acf186},\n url={https://doi.org/10.1088/2632-2153/acf186},\n year={2023},\n month={sep},\n publisher={IOP Publishing},\n volume={4},\n number={3},\n pages={035042},\n author={Charkin-Gorbulin, Anton and Cranmer, Kyle and Di Bello, Francesco Armando and Dreyer, Etienne and Ganguly, Sanmay and Gross, Eilam and Heinrich, Lukas and Kado, Marumi and Kakati, Nilotpal and Rieck, Patrick and Santi, Lorenzo and Tusoni, Matteo},\n title={Configurable calorimeter simulation for AI applications},\n journal={Machine Learning: Science and Technology}\n}"
  }
];

function renderPublications(container, entries) {
  const root = container.dataset.assetRoot || "";
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  container.innerHTML = entries.map((pub) => {
    const authorList = pub.authors.split(", ").map((author) => author === "Matteo Tusoni" ? `<span class="me">${escapeHtml(author)}</span>` : escapeHtml(author)).join(", ");
    const actions = pub.actions.map((action) => {
      const isGitHub = /^https:\/\/(?:www\.)?github\.com\//i.test(action.url);
      const label = isGitHub ? "GitHub" : action.label;
      const icon = isGitHub ? '<svg><use href="#icon-github"></use></svg>' : "";
      const url = /^https?:/.test(action.url) ? action.url : root + action.url;
      return `<a class="btn btn-secondary btn-sm" href="${escapeHtml(url)}" target="_blank" rel="noopener">${icon}${escapeHtml(label)}</a>`;
    }).join("");
    return `<article id="${escapeHtml(pub.id)}" class="publication">
      <div class="pub-media${pub.vertical ? " pub-media--vertical" : ""}">
        <span class="pub-category pub-category--${escapeHtml(pub.categoryStyle)}">${escapeHtml(pub.category)}</span>
        <div class="pub-thumb${pub.vertical ? " pub-thumb--vertical" : ""}"><img src="${escapeHtml(root + pub.image)}" alt="${escapeHtml(pub.imageAlt)}" loading="lazy" decoding="async" /></div>
      </div>
      <div class="pub-body">
        <div class="pub-heading"><div class="year">${escapeHtml(pub.venue)}</div></div>
        <h3>${escapeHtml(pub.title)}</h3>
        <p class="pub-authors">${authorList}</p>
        <p>${escapeHtml(pub.description)}</p>
        <div class="pub-actions">${actions}<button type="button" class="btn btn-secondary btn-sm btn-cite" data-cite="${escapeHtml(pub.citation)}">Cite</button></div>
      </div>
    </article>`;
  }).join("");
}

const publicationList = document.querySelector('[data-publications="all"]');
const selectedList = document.querySelector('[data-publications="selected"]');
if (selectedList) renderPublications(selectedList, publications.filter((pub) => pub.selected));

if (publicationList) {
  renderPublications(publicationList, publications);
  const typeFilters = document.getElementById("publication-types");
  const resultCount = document.getElementById("publication-results");
  let activeType = "all";

  function buildFilters(container, values, onSelect) {
    values.forEach((value) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "publication-filter";
      button.textContent = value === "all" ? "All" : value;
      button.setAttribute("aria-pressed", String(value === "all"));
      button.addEventListener("click", () => {
        container.querySelectorAll("button").forEach((item) => {
          item.setAttribute("aria-pressed", String(item === button));
        });
        onSelect(value);
        updatePublications();
      });
      container.appendChild(button);
    });
  }

  buildFilters(typeFilters, ["all", ...new Set(publications.map((pub) => pub.category))], (value) => { activeType = value; });
  function updatePublications() {
    let visibleCount = 0;
    publications.forEach((pub) => {
      const card = publicationList.querySelector(`#${pub.id}`);
      const visible = activeType === "all" || pub.category === activeType;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? "publication" : "publications"}`;
  }

  updatePublications();
}
