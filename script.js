const Pages = [
  "Page1",
  "Page2",
  "Page3",
  "Page4",
  "Page5",
  "Page6",
  "Page7",
  "Page8",
];

const FEEDBACKS = {
  Yes: "Cool 😎 – dann schauen wir mal, was zu deiner Reise passt…",
  Maybe: "Super 🙂 – wir helfen dir, Klarheit zu finden…",
  No: "Alles gut 👍 – wir finden trotzdem das Richtige für dich…",
};

const MODULES = {
  modulA: { name: "Basisjahr", price: 790, months: 12 },
  modulB: { name: "Profijahr", price: 890, months: 12 },
  modulC: { name: "Mentorship", price: 220, months: 12 },
  modulD: { name: "Bewerbungsmaterial", price: 290, months: 12 },
};

const QUESTION = {
  Q1: "Hast du bereits Schauspielerfahrung?",
  Q2: "Möchtest du Schauspiel zu deinem Beruf machen?",
  Q3: "Oder geht es dir mehr um persönliche Entwicklung und das Verbessern deiner Fähigkeiten?",
  Q4: "Ist dir langfristiges Mentoring und nachhaltige Begleitung wichtig?",
};
// ✅ Update progress bar
function updateProgressBar(currentPage) {
  let currentIndex = Pages.indexOf(currentPage);
  if (currentIndex === -1) return;

  let percentage = ((currentIndex + 1) / Pages.length) * 100;
  let bar = document.getElementById("progressBar");
  if (bar) bar.style.width = percentage + "%";
}

// ✅ Show page by id
function showPage(pageId) {
  Pages.forEach((p) => {
    let el = document.getElementById(p);
    if (el) el.classList.add("d-none");
  });

  let currentEl = document.getElementById(pageId);
  if (currentEl) currentEl.classList.remove("d-none");

  // Toggle header/footer
  if (pageId !== "Page1") {
    document.getElementById("footer").classList.remove("d-none");
    document.getElementById("header").classList.remove("d-none");
  } else {
    document.getElementById("footer").classList.add("d-none");
    document.getElementById("header").classList.add("d-none");
  }

  if (pageId === "Page6") {
    renderRecommendedCard();
  }

  if (pageId === "Page7") {
    renderSummary();
  }

  if (pageId === "Page8") {
    document.getElementById("footer").classList.add("d-none");
    document.getElementById("floatBack").classList.remove("d-none");
  } else {
    document.getElementById("floatBack").classList.add("d-none");
  }

  localStorage.setItem("Page", pageId);
  updateProgressBar(pageId);

  // ✅ Restore feedback if answered
  restoreFeedbackForPage(pageId);
}

// ✅ Restore answers + feedback
function restoreFeedbackForPage(pageId) {
  let questions = JSON.parse(localStorage.getItem("Questions")) || {};

  // Find all questions on this page
  let pageQuestions = document.querySelectorAll(`#${pageId} [id^="Q"]`);

  pageQuestions.forEach((qEl) => {
    let qId = qEl.id;
    let value = questions[qId];

    // Reset all buttons first
    let buttons = document.querySelectorAll(`#${qId} .btn`);
    buttons.forEach((b) => b.classList.remove("active"));

    let feedback = document.getElementById(`${qId}_feedback`);

    if (value) {
      // ✅ Restore active button
      buttons.forEach((b) =>
        b.innerText.trim() === value
          ? b.classList.add("active")
          : b.classList.remove("active")
      );

      // ✅ Restore feedback
      if (feedback) {
        feedback.textContent = FEEDBACKS[value] || "Please check feedback";
        feedback.classList.remove("d-none");
      }
    } else {
      // ❌ No answer saved → hide feedback
      if (feedback) {
        feedback.classList.add("d-none");
      }
    }
  });
}

// ✅ On load restore last visited page
window.onload = function () {
  let savedPage = localStorage.getItem("Page") || "Page1";
  showPage(savedPage);
};

// ✅ Next button
function Next(id) {
  let currentPage = localStorage.getItem("Page") || "Page1";
  let currentIndex = Pages.indexOf(currentPage);

  if (currentPage === "Page1" && id === "GetStarted") {
    showPage("Page2");
    return;
  }

  if (currentIndex !== -1 && currentIndex < Pages.length - 1) {
    showPage(Pages[currentIndex + 1]);
  } else {
  }
}

// ✅ Back button
function Back() {
  let currentPage = localStorage.getItem("Page") || "Page1";
  let currentIndex = Pages.indexOf(currentPage);

  if (currentIndex > 0) {
    showPage(Pages[currentIndex - 1]);
  }
}

// ✅ Answer selection
function selectAnswer(questionId, value, btn) {
  let buttons = document.querySelectorAll(`#${questionId} .btn`);
  buttons.forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  let feedback = document.getElementById(`${questionId}_feedback`);

  if (feedback) {
    feedback.textContent = FEEDBACKS[value] || "Please check feedback";
    feedback.classList.remove("d-none");
    // 🔄 Restart animation
    feedback.classList.remove("FEEDBACKS");
    void feedback.offsetWidth; // trigger reflow
    feedback.classList.add("FEEDBACKS");
  }

  let questions = JSON.parse(localStorage.getItem("Questions")) || {};
  questions[questionId] = value;
  localStorage.setItem("Questions", JSON.stringify(questions));
}

// ✅ Validation before next
function validateQuestion(questionId) {
  let questions = JSON.parse(localStorage.getItem("Questions")) || {};
  return !!questions[questionId];
}

// Map pages to questions
const PAGE_QUESTIONS = {
  Page2: ["Q1"],
  Page3: ["Q2"],
  Page4: ["Q3"],
  Page5: ["Q4"],
  // add more mappings as needed
};

function NextWithValidation(id) {
  let currentPage = localStorage.getItem("Page") || "Page1";

  if (PAGE_QUESTIONS[currentPage]) {
    let questions = PAGE_QUESTIONS[currentPage];
    for (let q of questions) {
      if (!validateQuestion(q)) {
        alert(`Please answer ${q} before continuing.`);
        return;
      }
    }
  }

  Next(id);
}

function getRecommendedModules() {
  const answers = JSON.parse(localStorage.getItem("Questions")) || {};
  const q1 = answers.Q1;
  const q2 = answers.Q2;
  const q3 = answers.Q3;
  const q4 = answers.Q4;

  const recSet = new Set();

  if (q1 === "No" || !q1) {
    if (q2 === "No") {
      recSet.add("modulA");
    } else if (q2 === "Maybe") {
      recSet.add("modulA");
      recSet.add("modulB");
    } else if (q2 === "Yes") {
      recSet.add("modulA");
      recSet.add("modulB");
      recSet.add("modulD");
      if (q4 === "Yes") recSet.add("modulC");
    } else {
      recSet.add("modulA");
    }
  } else if (q1 === "Yes") {
    if (q4 === "Yes" || q3 === "Yes") {
      recSet.add("modulC");
    }
    if (q2 === "Yes") {
      recSet.add("modulD");
    }
    if (q2 === "Maybe" && !recSet.size) {
      recSet.add("modulC");
    }
    if (recSet.size === 0) {
      recSet.add("modulC");
    }
  }

  const order = ["modulA", "modulB", "modulC", "modulD"];
  return order.filter((id) => recSet.has(id));
}

// Build one combined package
function buildCombinedPackage() {
  const recommended = getRecommendedModules();

  // If nothing recommended → default to modulA
  if (recommended.length === 0) return [MODULES.modulA];

  // Always return an array of modules in order
  return recommended.map((id) => MODULES[id]);
}

function renderRecommendedCard() {
  const cardRow = document.getElementById("recommendedCardRow");
  if (!cardRow) return;

  const pkgs = buildCombinedPackage();

  // Load stored selected modules
  let selected = JSON.parse(localStorage.getItem("SelectedModules")) || {};

  // Always auto-select combined package
  selected["combinedPackage"] = pkgs;
  localStorage.setItem("SelectedModules", JSON.stringify(selected));

  let years = {
    1: "erste",
    2: "zweite",
    3: "dritte",
    4: "vierte",
  };

  // Build display
  let htmlPrice = "";
  pkgs.forEach((pkg, index) => {
    const year = index + 1;
    htmlPrice += `<p class="p-0 m-0">CHF ${pkg.price} / Monat <small>(für das ${years[year]} Jahr)</small></p>`;
  });

  const names = pkgs.map((p) => p.name).join(" + ");

  cardRow.innerHTML = `
    <div class="col-12 col-md-8">
      <div class="card shadow-sm h-100 selected" 
           role="button" 
           id="combinedPackage"
           onclick="toggleModuleSelection(this.id,this)">
        <div class="card-body text-center">
          <h4>${names}</h4>
          ${htmlPrice}
        </div>
      </div>
    </div>
  `;
}

function toggleModuleSelection(modulId, element) {
  let selected = JSON.parse(localStorage.getItem("SelectedModules")) || {};

  if (selected[modulId]) {
    delete selected[modulId];
    element.classList.remove("selected");
  } else {
    if (modulId === "combinedPackage") {
      const pkgs = buildCombinedPackage();
      selected[modulId] = pkgs;
    } else {
      selected[modulId] = MODULES[modulId];
    }
    element.classList.add("selected");
  }

  localStorage.setItem("SelectedModules", JSON.stringify(selected));
}

function renderSummary() {
  const container = document.querySelector("#Page7 .card-body");
  if (!container) return;

  // Icons für Module
  const MODULE_ICONS = {
    basisjahr: "fas fa-seedling",
    profijahr: "fas fa-chart-line",
    mentorship: "fas fa-user-tie",
    bewerbungsmaterial: "fas fa-file-alt",
    default: "fas fa-graduation-cap",
  };

  function getModuleIcon(moduleId) {
    const normalizedId = moduleId.toLowerCase().replace(/[^a-z]/g, "");
    return MODULE_ICONS[normalizedId] || MODULE_ICONS.default;
  }

  container.innerHTML = `
    <div class="card-body p-4">
      <div id="modules-container"></div>
      <div id="total-section"></div>
    </div>
  `;

  let selected = JSON.parse(localStorage.getItem("SelectedModules")) || {};
  let total = 0;
  const modulesContainer = document.getElementById("modules-container");

  if (Object.keys(selected).length === 0) {
    modulesContainer.innerHTML = `
      <div class="text-center text-muted py-3">
        <i class="fas fa-box-open fa-2x mb-2"></i>
        <p>Noch keine Module ausgewählt.</p>
      </div>
    `;
    return;
  }

  Object.entries(selected).forEach(([moduleId, m]) => {
    const moduleIcon = getModuleIcon(moduleId);

    // Fall 1: Kombiniertes Paket (Array von Modulen)
    if (Array.isArray(m)) {
      let yearlyRates = "";
      m.forEach((pkg, idx) => {
        yearlyRates += `
          <div class="d-flex justify-content-between">
            <small class="text-muted">${idx + 1}. Jahr</small>
            <span class="fw-bold">CHF ${pkg.price.toLocaleString()} / Monat</span>
          </div>
        `;
        total += pkg.price; // 👉 nur den Monatsbetrag summieren
      });

      modulesContainer.innerHTML += `
        <div class="module-item border-bottom py-2">
          <div class="d-flex align-items-center">
            <div class="module-icon me-3 text-light">
              <i class="${moduleIcon} fa-lg"></i>
            </div>
            <div class="flex-grow-1">
              <h6 class="mb-1 fw-bold text-dark">${m
                .map((x) => x.name)
                .join(" + ")}</h6>
              ${yearlyRates}
            </div>
          </div>
        </div>
      `;
    }
    // Fall 2: Einzelnes Modul
    else {
      total += m.price; // 👉 nur den Monatsbetrag summieren

      modulesContainer.innerHTML += `
        <div class="module-item border-bottom py-2">
          <div class="d-flex align-items-center">
            <div class="module-icon me-3 text-light">
              <i class="${moduleIcon} fa-lg"></i>
            </div>
            <div class="flex-grow-1">
              <div class="d-flex justify-content-between align-items-start">
                <div>
                  <h6 class="mb-1 fw-bold text-dark">${m.name}</h6>
                  <small class="text-muted">CHF ${m.price.toLocaleString()} / Monat</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  });

  // Nur die Summe der Monatsbeträge anzeigen
  document.getElementById("total-section").innerHTML = `
    <div class="total-section mt-3 p-3 bg-light rounded shadow-sm">
      <div class="d-flex justify-content-between align-items-center">
        <h5 class="mb-0"><i class="fas fa-calculator me-2"></i>Gesamtkosten</h5>
        <div class="text-end">
          <h3 class="mb-0 text-dark">CHF ${toCommaAndDollar(total)}</h3>
          <small class="opacity-75">Komplettpaket</small>
        </div>
      </div>
    </div>
  `;
}

document
  .getElementById("contactForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault(); // Prevent page refresh

    document.getElementById("submitButton").textContent = "🚀 Sende ...";

    // Collect form data
    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
    };

    console.log("Form Data Collected:", formData);

    let model = await MapModels();

    let Question = await MapQuestions();

    // Generate PDF (returns blob or base64 depending on your generatePDF function)
    let pdfBlob = await generatePDF(formData);

    // Prepare FormData object
    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("phone", formData.phone);
    data.append("pdf", pdfBlob, formData.name + "SCHAUSPIELFABRIK.pdf");

    // Send to backend
    fetch("./SendMail.php", {
      method: "POST",
      body: data,
    })
      .then((res) => res.text())
      .then((res) => {
        console.log("Server Response:", res);
        document.getElementById("submitButton").textContent = "🚀 Gesendet";

        setTimeout(() => {
          document.getElementById("submitButton").textContent =
            "🚀 Jetzt absenden";
        }, 3000);
      })
      .catch((err) => {
        console.error("Error sending mail:", err);
      });
  });

function MapModels() {
  // Ausgewählte Module aus localStorage laden
  let SelectedModules =
    JSON.parse(localStorage.getItem("SelectedModules")) || {};

  const tableBody = document.getElementById("modelData");
  tableBody.innerHTML = ""; // Alte Daten löschen

  let total = 0;
  let moduleCount = 0;

  Object.entries(SelectedModules).forEach(([moduleKey, moduleVal]) => {
    if (Array.isArray(moduleVal)) {
      moduleVal.forEach((pkg, idx) => {
        moduleCount += 1;
        total += pkg.price ; // Preis pro Jahr

        const row = `
          <tr>
            <td><strong>${pkg.name} (Jahr ${idx + 1})</strong></td>
            <td>CHF ${pkg.price} / Monat</td>
            <td>12 Monate</td>
            <td><strong>CHF ${(pkg.price ).toLocaleString()}</strong></td>
          </tr>
        `;
        tableBody.innerHTML += row;
      });
    } else {
      const module = MODULES[moduleKey];
      if (module) {
        moduleCount += 1;
        total += module.price ;

        const row = `
          <tr>
            <td><strong>${module.name}</strong></td>
            <td>CHF ${module.price} / Monat</td>
            <td>12 Monate</td>
            <td><strong>CHF ${(module.price ).toLocaleString()}</strong></td>
          </tr>
        `;
        tableBody.innerHTML += row;
      }
    }
  });

  // Gesamtdauer = Anzahl Module × 12
  let totalDuration = moduleCount * 12;

  if (Object.keys(SelectedModules).length > 0) {
    tableBody.innerHTML += `
      <tr class="table-success fw-bold">
        <td colspan="2" class="text-end">Gesamtdauer</td>
        <td>${totalDuration} Monate</td>
        <td></td>
      </tr>
      <tr class="table-success fw-bold">
        <td colspan="3" class="text-end">Gesamtkosten</td>
        <td>CHF ${toCommaAndDollar(total)}</td>
      </tr>
    `;
  }
}



function MapQuestions() {
  // Get Questions object from localStorage
  let Questions = JSON.parse(localStorage.getItem("Questions")) || {};

  const tableBody = document.getElementById("questionsData");
  tableBody.innerHTML = ""; // Clear old data

  // Loop through each key (Q1, Q2, ...)
  Object.keys(Questions).forEach((qKey) => {
    const answer = Questions[qKey];

    const row = `
              <tr>
                <td><strong>${QUESTION?.[qKey] || "Check keys"}</strong></td>
                <td>${answer}</td>
              </tr>
            `;

    tableBody.innerHTML += row;
  });
}

const toCommaAndDollar = (x) =>
  Math.ceil(x)
    .toFixed(0)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");

async function generatePDF(formData) {
  const personalDetailsBody = document.getElementById("personalDetailsData");
  if (personalDetailsBody) {
    personalDetailsBody.innerHTML = `
      <tr>
        <td>${formData.name}</td>
        <td>${formData.email}</td>
        <td>${formData.phone}</td>
      </tr>
    `;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Get page dimensions
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  // Define image dimensions
  const imgWidth = 100;
  const imgHeight = 30;
  const x = (pageWidth - imgWidth) / 2;
  const y = pageHeight - imgHeight - 10;

  doc.setTextColor("#000");
  doc.setFont("Roboto Slab", "bold");

  // === Persönliche Angaben ===
  doc.setFontSize(18);
  doc.text("Persönliche Angaben", 10, 20);

  doc.autoTable({
    html: `#PersonalDetailsTable`,
    margin: { left: 10 },
    startY: 25,
    theme: "grid",
    headStyles: {
      fillColor: "#fb5d5d",
      fontSize: 12,
    },
  });

  // === Ausgewählte Module ===
  let nextY = doc.lastAutoTable.finalY + 15; // Abstand nach letzter Tabelle
  doc.setFontSize(18);
  doc.text("Ausgewählte Module", 10, nextY);

  doc.autoTable({
    html: `#ModuleTable`,
    margin: { left: 10 },
    startY: nextY + 5,
    theme: "grid",
    headStyles: {
      fillColor: "#fb5d5d",
      fontSize: 12,
    },
  });

  // === Fragen ===
  nextY = doc.lastAutoTable.finalY + 15; // Abstand nach Modultabelle
  doc.setFontSize(18);
  doc.text("Fragen", 10, nextY);

  doc.autoTable({
    html: `#QuestionTable`,
    margin: { left: 10 },
    startY: nextY + 5,
    theme: "grid",
    headStyles: {
      fillColor: "#fb5d5d",
      fontSize: 12,
    },
  });

  // === Logo unten ===
  doc.addImage("./assets/images/logo.jpg", "JPEG", x, y, imgWidth, imgHeight);

  // === Download PDF ===
  doc.save(formData.name + " SCHAUSPIELFABRIK.pdf");

  // === Return blob as well ===
  const pdfData = doc.output("blob");
  return pdfData;
}
