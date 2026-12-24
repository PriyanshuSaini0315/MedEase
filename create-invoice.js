const templates = [
  { name: "Classic Green", color: "#047857", desc: "Clean green theme for medical stores", price: "Free" },
  { name: "Classic Blue", color: "#1d4ed8", desc: "Elegant blue theme for invoices", price: "Free" },
  { name: "Ocean Blue", color: "#0284c7", desc: "Deep blue theme for presentations", price: "₹10" },
  { name: "Slate Grey", color: "#475569", desc: "Professional grey corporate theme", price: "₹10" },
  { name: "Classic Red", color: "#dc2626", desc: "Bold red theme for billing", price: "₹10" },
  { name: "Soft Pink", color: "#ec4899", desc: "Gentle pink theme for creatives", price: "₹10" },
  { name: "Sky Blue", color: "#0ea5e9", desc: "Light sky theme for fresh look", price: "₹10" },
  { name: "Royal Violet", color: "#7c3aed", desc: "Rich violet theme for premium use", price: "₹10" },
  { name: "Sunset Orange", color: "#ea580c", desc: "Vibrant orange theme", price: "₹10" },
  { name: "Navy Blue", color: "#1e3a8a", desc: "Deep navy professional theme", price: "₹10" },
  { name: "Dark Coral", color: "#b45309", desc: "Warm coral theme for strong brands", price: "₹10" },
  { name: "Gold Blue", color: "#ca8a04", desc: "Gold accent luxury layout", price: "₹10" }
];

let selectedTemplate = "Classic Green";
let rowCount = 0;

function addRow(sample = false) {
  rowCount++;
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td class="sno">${rowCount}</td>
    <td><input type="text" class="left" placeholder="Product..." value="${sample ? 'Paracetamol 650mg' : ''}"></td>
    <td><input type="text" placeholder="3004" value="${sample ? '3004' : ''}"></td>
    <td><input type="text" placeholder="10x10" value="${sample ? '1x15' : ''}"></td>
    <td><input type="number" class="qty" min="0" value="${sample ? '10' : '0'}" oninput="recalculate()"></td>
    <td><input type="number" class="free" min="0" value="0" oninput="recalculate()"></td>
    <td><input type="text" placeholder="B-101"></td>
    <td><input type="text" placeholder="MM-YYYY"></td>
    <td><input type="number" class="mrp" min="0" value="${sample ? '35' : '0'}"></td>
    <td><input type="number" class="price" min="0" step="0.01" value="${sample ? '28' : '0'}" oninput="recalculate()"></td>
    <td><input type="number" class="discPct" min="0" max="100" value="0" oninput="recalculate()"></td>
    <td class="discAmt">0.00</td>
    <td><input type="number" class="gstPct" min="0" max="28" value="${sample ? '12' : '0'}" oninput="recalculate()"></td>
    <td class="gstAmt">0.00</td>
    <td class="rowTotal" style="font-weight:600;">0.00</td>
    <td><button class="del-btn" onclick="deleteRow(this)">&times;</button></td>
  `;
  document.getElementById('invoiceBody').appendChild(tr);
  recalculate();
}

function deleteRow(btn) {
  btn.closest('tr').remove();
  document.querySelectorAll('#invoiceBody tr').forEach((r, i) => {
    r.querySelector('.sno').textContent = i + 1;
  });
  recalculate();
}

function fmt(num) {
  const format = document.getElementById('amountFormat').value;
  const cur = document.getElementById('currencySelect').value;
  return cur + ' ' + num.toLocaleString(format, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function recalculate() {
  let totalQty = 0, totalFree = 0, subTotal = 0, totalDisc = 0, totalGst = 0, grand = 0;

  document.querySelectorAll('#invoiceBody tr').forEach(tr => {
    const qty = parseFloat(tr.querySelector('.qty').value) || 0;
    const free = parseFloat(tr.querySelector('.free').value) || 0;
    const price = parseFloat(tr.querySelector('.price').value) || 0;
    const discPct = parseFloat(tr.querySelector('.discPct').value) || 0;
    const gstPct = parseFloat(tr.querySelector('.gstPct').value) || 0;

    const base = qty * price;
    const discAmt = base * (discPct / 100);
    const taxable = base - discAmt;
    const gstAmt = taxable * (gstPct / 100);
    const total = taxable + gstAmt;

    tr.querySelector('.discAmt').textContent = discAmt.toFixed(2);
    tr.querySelector('.gstAmt').textContent = gstAmt.toFixed(2);
    tr.querySelector('.rowTotal').textContent = total.toFixed(2);

    totalQty += qty;
    totalFree += free;
    subTotal += base;
    totalDisc += discAmt;
    totalGst += gstAmt;
    grand += total;
  });

  const extraCharge = parseFloat(document.getElementById('extraCharges').value) || 0;
  const extraDisc = parseFloat(document.getElementById('extraDiscount').value) || 0;
  const extraShip = parseFloat(document.getElementById('extraShipping').value) || 0;
  grand = grand + extraCharge + extraShip - extraDisc;

  document.getElementById('sumQty').textContent = totalQty + ' Pcs.';
  document.getElementById('sumFree').textContent = totalFree + ' Pcs.';
  document.getElementById('sumSub').textContent = fmt(subTotal);
  document.getElementById('sumDisc').textContent = fmt(totalDisc + extraDisc);
  document.getElementById('sumGst').textContent = fmt(totalGst);
  document.getElementById('grandTotal').textContent = fmt(Math.max(0, grand));
}

function toggleExtra(id) {
  const el = document.getElementById(id);
  el.style.display = el.style.display === 'none' || el.style.display === '' ? 'inline-block' : 'none';
}

function applyTheme(color) {
  document.documentElement.style.setProperty('--accent', color);
  document.getElementById('colorPicker').value = color;
}

function toggleType() {
  const isService = document.getElementById('typeToggle').checked;
  document.getElementById('typeLabel').textContent = isService ? 'SERVICE' : 'PRODUCT';
  document.getElementById('itemColHeader').textContent = isService ? 'SERVICE NAME' : 'PRODUCT NAME';
}

function toggleLogoPos() {
  const isRight = document.getElementById('logoPosToggle').checked;
  document.getElementById('logoPosLabel').textContent = isRight ? 'RIGHT' : 'LEFT';
  document.getElementById('storeBrand').classList.toggle('right', isRight);
}

function changeFont(font) {
  document.documentElement.style.setProperty('--invoice-font', font);
}

function renderTemplates() {
  const grid = document.getElementById('templateGrid');
  grid.innerHTML = templates.map(t => `
    <div class="tpl-card ${t.name === selectedTemplate ? 'selected' : ''}" onclick="selectTemplate('${t.name}', '${t.color}')">
      <div>
        <div class="tpl-thumb" style="border-top:4px solid ${t.color};">
          <span class="tpl-badge" style="background:${t.color};">${t.name}</span>
          <div class="tpl-bar" style="background:${t.color};"></div>
          <div class="tpl-lines"></div>
          <div class="tpl-lines" style="width:60%;"></div>
        </div>
        <h5>${t.name}</h5>
        <p>${t.desc}</p>
      </div>
      <div class="tpl-foot">
        <span><strong>${t.price}</strong> · ⭐ 5.0</span>
        <button class="tpl-btn">${t.name === selectedTemplate ? 'Selected' : 'View'}</button>
      </div>
    </div>
  `).join('');
}

function openTemplateModal() {
  renderTemplates();
  document.getElementById('templateModal').classList.add('open');
}

function closeTemplateModal() {
  document.getElementById('templateModal').classList.remove('open');
}

function selectTemplate(name, color) {
  selectedTemplate = name;
  document.getElementById('activeTemplateName').textContent = name;
  applyTheme(color);
  closeTemplateModal();
}

addRow(true);
addRow();
addRow();

/*___________________________________________________________________________________________________________________________________________*/

// ===== 6 Bottom Feature Cards Logic =====
let qrDataUrl = "";
let signDataUrl = "";
let bankEnabled = false;

function openFeatureEditor(id) {
  if (id === "edQR") {
    document.getElementById("inQRFile").click();
    return;
  }

  document.querySelectorAll(".editor-panel").forEach((el) => {
    if (el.id === id) {
      el.hidden = !el.hidden;
    } else {
      el.hidden = true;
    }
  });
}

function closeFeatureEditors() {
  document.querySelectorAll(".editor-panel").forEach((el) => (el.hidden = true));
}

function updateExtras() {
  // Terms
  const terms = document.getElementById("inTerms").value.trim();
  document.getElementById("outTerms").hidden = !terms;
  document.getElementById("outTermsText").textContent = terms;

  // Notes
  const notes = document.getElementById("inNotes").value.trim();
  document.getElementById("outNotes").hidden = !notes;
  document.getElementById("outNotesText").textContent = notes;

  // QR Code
  const qrCaption = document.getElementById("inQRCaption").value.trim();
  document.getElementById("outQR").hidden = !qrDataUrl;
  if (qrDataUrl) {
    document.getElementById("outQRImg").src = qrDataUrl;
    document.getElementById("outQRCaption").textContent = qrCaption;
  }

  // Watermark
  const wm = document.getElementById("inWatermark").value.trim();
  const op = document.getElementById("inWmOpacity").value;
  const wmEl = document.getElementById("watermarkLayer");
  wmEl.textContent = wm;
  wmEl.style.color = `rgba(15, 23, 42, ${op})`;

  // Bank Details
  document.getElementById("outBank").hidden = !bankEnabled;
  if (bankEnabled) {
    const lines = [
      ["Bank", document.getElementById("inBankName").value.trim()],
      ["Branch", document.getElementById("inBankBranch").value.trim()],
      ["A/C No", document.getElementById("inBankAcc").value.trim()],
      ["IFSC", document.getElementById("inBankIfsc").value.trim()],
      ["UPI", document.getElementById("inBankUpi").value.trim()]
    ]
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`);
    document.getElementById("outBankText").textContent = lines.join("\n");
  }

  // Signature
  const signName = document.getElementById("inSignName").value.trim();
  const hasSign = Boolean(signDataUrl || signName);
  document.getElementById("outSign").hidden = !hasSign;
  const imgEl = document.getElementById("outSignImg");
  if (signDataUrl) {
    imgEl.src = signDataUrl;
    imgEl.hidden = false;
  } else {
    imgEl.hidden = true;
  }
  document.getElementById("outSignName").textContent = signName || "Authorised Signatory";
}

function handleQRUpload(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    qrDataUrl = reader.result;
    updateExtras();
  };
  reader.readAsDataURL(file);
}

function handleSignUpload(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    signDataUrl = reader.result;
    updateExtras();
  };
  reader.readAsDataURL(file);
}

function applyBankDetails() {
  bankEnabled = true;
  updateExtras();
}

function clearTerms() {
  document.getElementById("inTerms").value = "";
  updateExtras();
}

function clearNotes() {
  document.getElementById("inNotes").value = "";
  updateExtras();
}

function clearQR() {
  qrDataUrl = "";
  document.getElementById("inQRFile").value = "";
  document.getElementById("inQRCaption").value = "";
  updateExtras();
}

function clearWatermark() {
  document.getElementById("inWatermark").value = "";
  updateExtras();
}

function clearBank() {
  bankEnabled = false;
  updateExtras();
}

function clearSign() {
  signDataUrl = "";
  document.getElementById("inSignFile").value = "";
  document.getElementById("inSignName").value = "";
  updateExtras();
}
updateExtras();

