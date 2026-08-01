(function () {
  const models = window.MODELS || [];
  const layers = window.LAYERS || [];

  const state = {
    query: "",
    layer: "全部层面",
    tag: "全部领域"
  };

  const byId = (id) => document.getElementById(id);
  const layerGrid = byId("layerGrid");
  const tagFilter = byId("tagFilter");
  const modelGrid = byId("modelGrid");
  const emptyState = byId("emptyState");
  const resultCount = byId("resultCount");
  const searchInput = byId("searchInput");
  const layerSelect = byId("layerSelect");
  const activeLayerTitle = byId("activeLayerTitle");
  const activeLayerNote = byId("activeLayerNote");

  function layerModelCount(layerId) {
    if (layerId === "全部层面") return models.length;
    return models.filter((model) => model.layer === layerId).length;
  }

  function renderLayers() {
    if (!layerGrid) return;
    const allLayer = `
      <button class="layer-card all${state.layer === "全部层面" ? " active" : ""}" type="button" data-layer="全部层面">
        <strong>全部</strong>
        <h3>全部层面</h3>
        <p>查看 7 个层面的全部 ${models.length} 个模型。</p>
        <span>${models.length} 个模型</span>
      </button>
    `;
    const layerCards = layers.map((layer) => `
      <button class="layer-card${state.layer === layer.id ? " active" : ""}" type="button" data-layer="${layer.id}">
        <strong>${layer.id}</strong>
        <h3>${layer.name}</h3>
        <p>${layer.question}</p>
        <span>${layerModelCount(layer.id)} 个模型</span>
      </button>
    `).join("");
    layerGrid.innerHTML = allLayer + layerCards;
  }

  function renderLayerOptions() {
    if (!layerSelect) return;
    layerSelect.innerHTML = [
      `<option>全部层面</option>`,
      ...layers.map((layer) => `<option value="${layer.id}">${layer.id}：${layer.name}</option>`)
    ].join("");
  }

  function getTags() {
    const tags = new Set();
    models.forEach((model) => (model.domains || []).forEach((tag) => tags.add(tag)));
    return ["全部领域", ...Array.from(tags).sort((a, b) => a.localeCompare(b, "zh-Hans-CN"))];
  }

  function renderTags() {
    if (!tagFilter) return;
    tagFilter.innerHTML = getTags().map((tag) => `
      <button class="tag-button${state.tag === tag ? " active" : ""}" type="button" data-tag="${tag}">${tag}</button>
    `).join("");
  }

  function filterModels() {
    const q = state.query.trim().toLowerCase();
    return models
      .filter((model) => {
        const haystack = [
          model.title,
          model.english || "",
          model.layer,
          model.layerName,
          model.question,
          model.summary,
          ...(model.domains || [])
        ].join(" ").toLowerCase();
        const matchesQuery = !q || haystack.includes(q);
        const matchesLayer = state.layer === "全部层面" || model.layer === state.layer;
        const matchesTag = state.tag === "全部领域" || (model.domains || []).includes(state.tag);
        return matchesQuery && matchesLayer && matchesTag;
      })
      .sort((a, b) => a.id - b.id);
  }

  function modelUrl(model) {
    return model.detailUrl || "";
  }

  function renderModelCard(model) {
    const url = modelUrl(model);
    const isReady = model.status === "已完成" && url;
    const tag = isReady ? "a" : "article";
    const attrs = isReady
      ? `href="${url}" aria-label="查看${model.title}"`
      : `aria-label="${model.title}尚待整理"`;

    return `
      <${tag} class="model-card${isReady ? "" : " inactive"}" ${attrs}>
        <div>
          <div class="model-meta">
            <span><span class="model-number">${String(model.id).padStart(2, "0")}</span> · ${model.layer} ${model.layerName}</span>
            <span class="status${model.status === "已完成" ? "" : " pending"}">${model.status}</span>
          </div>
          <h3>${model.title}</h3>
          <p>${model.summary}</p>
        </div>
        ${(model.domains || []).length ? `
          <div class="model-tags">
            ${model.domains.slice(0, 4).map((tagName) => `<span class="tag">${tagName}</span>`).join("")}
          </div>
        ` : ""}
      </${tag}>
    `;
  }

  function renderModels() {
    if (!modelGrid) return;
    const filtered = filterModels();
    resultCount.textContent = `${filtered.length} / ${models.length} 个模型`;
    emptyState.style.display = filtered.length ? "none" : "block";
    renderActiveLayer(filtered.length);
    modelGrid.innerHTML = filtered.map(renderModelCard).join("");
  }

  function renderActiveLayer(filteredCount) {
    if (!activeLayerTitle || !activeLayerNote) return;
    if (state.layer === "全部层面") {
      activeLayerTitle.textContent = "全部层面";
      activeLayerNote.textContent = `显示全部 ${models.length} 个模型，当前筛选后还有 ${filteredCount} 个。`;
      return;
    }

    const layer = layers.find((item) => item.id === state.layer);
    if (!layer) return;
    activeLayerTitle.textContent = `${layer.id} · ${layer.name}`;
    activeLayerNote.textContent = `${layer.purpose}。当前筛选后还有 ${filteredCount} 个模型。`;
  }

  function bindEvents() {
    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        state.query = event.target.value;
        renderModels();
      });
    }

    if (layerSelect) {
      layerSelect.addEventListener("change", (event) => {
        state.layer = event.target.value;
        renderLayers();
        renderModels();
      });
    }

    if (layerGrid) {
      layerGrid.addEventListener("click", (event) => {
        const button = event.target.closest("[data-layer]");
        if (!button) return;
        state.layer = button.dataset.layer;
        if (layerSelect) layerSelect.value = state.layer;
        renderLayers();
        renderModels();
      });
    }

    if (tagFilter) {
      tagFilter.addEventListener("click", (event) => {
        const button = event.target.closest("[data-tag]");
        if (!button) return;
        state.tag = button.dataset.tag;
        renderTags();
        renderModels();
      });
    }
  }

  renderLayers();
  renderLayerOptions();
  renderTags();
  renderModels();
  bindEvents();
})();
