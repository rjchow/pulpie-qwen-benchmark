(function () {
  "use strict";

  function startBenchmarkApp(data) {
  const state = {
    dataset: "live",
    selectedId: null,
    query: "",
    left: null,
    right: null,
  };

  const artifactLabels = {
    visible_text: "Original visible text",
    rendered_html: "Rendered HTML input",
    input_html: "Synthetic HTML input",
    gold: "Gold extraction",
    pulpie: "Pulpie output",
    qwen: "Qwen output",
    qwen_32k: "Qwen 32k output",
    qwen_128k: "Qwen 128k output",
  };

  const els = {
    runMeta: document.getElementById("run-meta"),
    syntheticVerdict: document.getElementById("synthetic-verdict"),
    syntheticMetrics: document.getElementById("synthetic-metrics"),
    liveVerdict: document.getElementById("live-verdict"),
    liveMetrics: document.getElementById("live-metrics"),
    tabs: Array.from(document.querySelectorAll(".tab")),
    search: document.getElementById("case-search"),
    list: document.getElementById("case-list"),
    language: document.getElementById("case-language"),
    title: document.getElementById("case-title"),
    sourceLink: document.getElementById("source-link"),
    note: document.getElementById("case-note"),
    metrics: document.getElementById("metrics-grid"),
    screenshotWrap: document.getElementById("screenshot-wrap"),
    screenshot: document.getElementById("screenshot"),
    leftSelect: document.getElementById("left-select"),
    rightSelect: document.getElementById("right-select"),
    leftTitle: document.getElementById("left-title"),
    rightTitle: document.getElementById("right-title"),
    leftPane: document.getElementById("left-pane"),
    rightPane: document.getElementById("right-pane"),
    copyButtons: Array.from(document.querySelectorAll(".copy-button")),
  };

  function formatSeconds(value) {
    if (value === undefined || value === null) return "-";
    if (value < 10) return `${Number(value).toFixed(2)}s`;
    return `${Number(value).toFixed(1)}s`;
  }

  function formatNumber(value) {
    if (value === undefined || value === null) return "-";
    if (typeof value === "number") {
      if (Number.isInteger(value)) return value.toLocaleString();
      return value.toLocaleString(undefined, { maximumFractionDigits: 4 });
    }
    return String(value);
  }

  function datasetRows() {
    return data.datasets[state.dataset] || [];
  }

  function selectedRow() {
    return datasetRows().find((row) => row.id === state.selectedId) || datasetRows()[0];
  }

  function artifactKeys(row) {
    return Object.keys(row.artifacts || {});
  }

  function defaultPair(row) {
    if (state.dataset === "live") {
      if (row.id === "cna_singapore" && row.artifacts.qwen_128k) {
        return ["qwen_32k", "qwen_128k"];
      }
      return ["visible_text", row.artifacts.qwen_32k ? "qwen_32k" : "pulpie"];
    }
    return ["gold", "pulpie"];
  }

  function setDataset(dataset) {
    state.dataset = dataset;
    state.selectedId = (data.datasets[dataset] || [])[0]?.id || null;
    state.query = "";
    els.search.value = "";
    const row = selectedRow();
    [state.left, state.right] = defaultPair(row);
    render();
  }

  function renderSummary() {
    els.runMeta.textContent = `${data.hardware}. ${data.models.pulpie}. ${data.models.qwen}. ${data.models.qwen_contexts}.`;
    els.syntheticVerdict.textContent = data.summaries.synthetic.verdict;
    els.syntheticMetrics.textContent = `Pulpie avg ${data.summaries.synthetic.pulpie_avg_seconds}s; Qwen avg ${data.summaries.synthetic.qwen_avg_seconds}s; ${data.summaries.synthetic.speedup}x speed gap.`;
    els.liveVerdict.textContent = data.summaries.live.verdict;
    els.liveMetrics.textContent = `Pulpie avg ${data.summaries.live.pulpie_avg_seconds}s; Qwen 32k avg ${data.summaries.live.qwen_32k_avg_seconds}s; ${data.summaries.live.speedup}x speed gap.`;
  }

  function renderTabs() {
    els.tabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.dataset === state.dataset);
    });
  }

  function rowMatches(row) {
    if (!state.query) return true;
    const haystack = [
      row.id,
      row.language,
      row.title,
      row.source_url,
      row.note,
      row.winner,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(state.query.toLowerCase());
  }

  function renderList() {
    els.list.replaceChildren();
    const rows = datasetRows().filter(rowMatches);
    rows.forEach((row) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "case-button";
      button.classList.toggle("active", row.id === state.selectedId);
      button.dataset.id = row.id;
      const title = document.createElement("strong");
      title.textContent = row.title || row.id;
      const meta = document.createElement("span");
      meta.textContent =
        state.dataset === "live"
          ? `${row.language} · ${row.winner || "Mixed"}`
          : `${row.language} · ${row.id}`;
      button.append(title, meta);
      els.list.append(button);
    });
  }

  function metricCard(label, value) {
    const card = document.createElement("div");
    card.className = "metric";
    const key = document.createElement("b");
    key.textContent = label;
    const val = document.createElement("span");
    val.textContent = value;
    card.append(key, val);
    return card;
  }

  function renderMetrics(row) {
    els.metrics.replaceChildren();
    if (state.dataset === "synthetic") {
      els.metrics.append(
        metricCard("Pulpie F1", formatNumber(row.metrics.pulpie.char_f1)),
        metricCard("Qwen F1", formatNumber(row.metrics.qwen.char_f1)),
        metricCard("Pulpie time", formatSeconds(row.metrics.pulpie.wall_seconds)),
        metricCard("Qwen time", formatSeconds(row.metrics.qwen.wall_seconds)),
        metricCard("Pulpie boilerplate", formatNumber(row.metrics.pulpie.boilerplate_phrase_rate)),
        metricCard("Qwen boilerplate", formatNumber(row.metrics.qwen.boilerplate_phrase_rate)),
        metricCard("Pulpie blocks", `${row.metrics.pulpie.blocks_kept}/${row.metrics.pulpie.blocks_dropped}`),
        metricCard("Qwen tokens", `${formatNumber(row.metrics.qwen.prompt_eval_count)} + ${formatNumber(row.metrics.qwen.eval_count)}`)
      );
      return;
    }

    els.metrics.append(
      metricCard("Pulpie time", formatSeconds(row.metrics.pulpie.wall_seconds)),
      metricCard("Qwen 32k time", formatSeconds(row.metrics.qwen_32k.wall_seconds)),
      metricCard("Input HTML", `${formatNumber(row.input.rendered_html_chars)} chars`),
      metricCard("Visible text", `${formatNumber(row.input.visible_text_chars)} chars`)
    );

    if (row.metrics.qwen_128k_steady) {
      els.metrics.append(
        metricCard("Qwen 128k steady", formatSeconds(row.metrics.qwen_128k_steady.wall_seconds)),
        metricCard("128k load", formatSeconds(row.metrics.qwen_128k_steady.load_duration_seconds)),
        metricCard("128k prompt tokens", formatNumber(row.metrics.qwen_128k_steady.prompt_eval_count)),
        metricCard("128k output chars", formatNumber(row.metrics.qwen_128k_steady.output_chars))
      );
    } else if (row.metrics.qwen_128k_first) {
      els.metrics.append(
        metricCard("Qwen 128k time", formatSeconds(row.metrics.qwen_128k_first.wall_seconds)),
        metricCard("128k prompt tokens", formatNumber(row.metrics.qwen_128k_first.prompt_eval_count))
      );
    } else {
      els.metrics.append(
        metricCard("Qwen prompt tokens", formatNumber(row.metrics.qwen_32k.prompt_eval_count)),
        metricCard("Qwen output chars", formatNumber(row.metrics.qwen_32k.output_chars))
      );
    }
  }

  function renderSelect(select, row, selected) {
    const options = artifactKeys(row);
    select.replaceChildren();
    options.forEach((key) => {
      const option = document.createElement("option");
      option.value = key;
      option.textContent = artifactLabels[key] || key;
      select.append(option);
    });
    select.value = options.includes(selected) ? selected : options[0];
  }

  function renderPane(row, key, titleEl, paneEl) {
    titleEl.textContent = artifactLabels[key] || key;
    paneEl.textContent = row.artifacts[key] || "";
  }

  function renderCase() {
    const row = selectedRow();
    if (!row) return;
    state.selectedId = row.id;
    const keys = artifactKeys(row);
    if (!keys.includes(state.left) || !keys.includes(state.right)) {
      [state.left, state.right] = defaultPair(row);
    }

    els.language.textContent = `${row.language}${row.winner ? ` · Winner: ${row.winner}` : ""}`;
    els.title.textContent = row.title || row.id;
    els.note.textContent = row.note || "";
    els.note.hidden = !row.note;

    if (row.final_url || row.source_url) {
      els.sourceLink.hidden = false;
      els.sourceLink.href = row.final_url || row.source_url;
    } else {
      els.sourceLink.hidden = true;
      els.sourceLink.removeAttribute("href");
    }

    if (row.screenshot) {
      els.screenshotWrap.hidden = false;
      els.screenshot.src = row.screenshot;
    } else {
      els.screenshotWrap.hidden = true;
      els.screenshot.removeAttribute("src");
    }

    renderMetrics(row);
    renderSelect(els.leftSelect, row, state.left);
    renderSelect(els.rightSelect, row, state.right);
    state.left = els.leftSelect.value;
    state.right = els.rightSelect.value;
    renderPane(row, state.left, els.leftTitle, els.leftPane);
    renderPane(row, state.right, els.rightTitle, els.rightPane);
  }

  function render() {
    renderSummary();
    renderTabs();
    renderList();
    renderCase();
  }

  els.tabs.forEach((tab) => {
    tab.addEventListener("click", () => setDataset(tab.dataset.dataset));
  });

  els.search.addEventListener("input", (event) => {
    state.query = event.target.value;
    renderList();
  });

  els.list.addEventListener("click", (event) => {
    const button = event.target.closest(".case-button");
    if (!button) return;
    state.selectedId = button.dataset.id;
    const row = selectedRow();
    [state.left, state.right] = defaultPair(row);
    render();
  });

  els.leftSelect.addEventListener("change", (event) => {
    state.left = event.target.value;
    renderCase();
  });

  els.rightSelect.addEventListener("change", (event) => {
    state.right = event.target.value;
    renderCase();
  });

  els.copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const pane = button.dataset.side === "left" ? els.leftPane : els.rightPane;
      const text = pane.textContent || "";
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.append(textarea);
        textarea.select();
        document.execCommand("copy");
        textarea.remove();
      }
      const original = button.textContent;
      button.textContent = "Copied";
      setTimeout(() => {
        button.textContent = original;
      }, 900);
    });
  });

  state.selectedId = data.datasets.live[0]?.id || null;
  const first = selectedRow();
  [state.left, state.right] = defaultPair(first);
  render();
  }

  function base64ToBytes(value) {
    const binary = atob(value);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return bytes;
  }

  async function decryptPayload(password) {
    const payload = window.ENCRYPTED_BENCHMARK_DATA;
    const encodedPassword = new TextEncoder().encode(password);
    const keyMaterial = await crypto.subtle.importKey(
      "raw",
      encodedPassword,
      "PBKDF2",
      false,
      ["deriveKey"]
    );
    const key = await crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: base64ToBytes(payload.salt),
        iterations: payload.iterations,
        hash: "SHA-256",
      },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );
    const plaintext = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: base64ToBytes(payload.iv) },
      key,
      base64ToBytes(payload.ciphertext)
    );
    return JSON.parse(new TextDecoder().decode(plaintext));
  }

  function setupUnlock() {
    const form = document.getElementById("unlock-form");
    const input = document.getElementById("unlock-password");
    const error = document.getElementById("unlock-error");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      error.textContent = "Decrypting...";
      const submit = form.querySelector("button");
      submit.disabled = true;
      try {
        const data = await decryptPayload(input.value);
        input.value = "";
        document.body.classList.remove("locked");
        error.textContent = "";
        startBenchmarkApp(data);
      } catch (exception) {
        error.textContent = "Password did not decrypt the benchmark data.";
        submit.disabled = false;
      }
    });
  }

  if (window.BENCHMARK_DATA) {
    document.body.classList.remove("locked");
    startBenchmarkApp(window.BENCHMARK_DATA);
  } else {
    setupUnlock();
  }
})();
