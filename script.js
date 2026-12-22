// CarePulse — LocalStorage Hospital Management System
const STORAGE_KEY = "carepulse_hms_data_v1";

function seedData() {
  const now = new Date();
  now.setHours(now.getHours() + 2);
  const dt = now.toISOString().slice(0, 16);

  return {
    patients: [
      { id: "p1", code: "PAT-101", name: "Tanvir Ahmed", age: 32, gender: "Male", blood: "O+", phone: "01711-445566", status: "Outpatient" },
      { id: "p2", code: "PAT-102", name: "Nusrat Jahan", age: 26, gender: "Female", blood: "A+", phone: "01812-778899", status: "Admitted" },
      { id: "p3", code: "PAT-103", name: "Rafiqul Islam", age: 45, gender: "Male", blood: "B+", phone: "01913-223344", status: "Outpatient" }
    ],
    doctors: [
      { id: "d1", name: "Dr. Farhana Rahman", dept: "Cardiology", schedule: "Sun–Thu, 4PM–8PM", fee: 1000 },
      { id: "d2", name: "Dr. Kamrul Hasan", dept: "Medicine", schedule: "Sat–Wed, 10AM–2PM", fee: 700 },
      { id: "d3", name: "Dr. Sabrina Akter", dept: "Pediatrics", schedule: "Mon–Fri, 3PM–7PM", fee: 800 }
    ],
    appointments: [
      { id: "a1", patientId: "p1", doctorId: "d1", datetime: dt, reason: "Chest checkup", status: "Scheduled" },
      { id: "a2", patientId: "p2", doctorId: "d2", datetime: dt, reason: "Fever & lab review", status: "Completed" }
    ],
    bills: [
      { id: "b1", invoice: "INV-1001", patientId: "p1", service: "Cardiology Consultation", amount: 1000, status: "Paid" },
      { id: "b2", invoice: "INV-1002", patientId: "p2", service: "Ward & Lab Charges", amount: 4500, status: "Pending" }
    ]
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedData();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.patients) && Array.isArray(parsed.doctors) && Array.isArray(parsed.appointments) && Array.isArray(parsed.bills)) {
      return parsed;
    }
    return seedData();
  } catch {
    return seedData();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(msg) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function switchTab(tab) {
  document.querySelectorAll(".tab-section").forEach((s) => s.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
  document.getElementById("tab-" + tab)?.classList.add("active");
  document.querySelector(`.nav-btn[data-tab="${tab}"]`)?.classList.add("active");

  const titles = {
    dashboard: "Dashboard",
    patients: "Patients Directory",
    doctors: "Doctors & Departments",
    appointments: "Appointments Queue",
    billing: "Billing & Invoices"
  };
  document.getElementById("pageTitle").textContent = titles[tab] || "Dashboard";
  document.getElementById("sidebar").classList.remove("open");
}

function renderAll() {
  renderDashboard();
  renderPatients();
  renderDoctors();
  renderAppointmentSelectors();
  renderAppointments();
  renderBilling();
}

function renderDashboard() {
  const admitted = state.patients.filter((p) => p.status === "Admitted").length;
  const scheduled = state.appointments.filter((a) => a.status === "Scheduled").length;
  const completed = state.appointments.filter((a) => a.status === "Completed").length;
  const collected = state.bills.filter((b) => b.status === "Paid").reduce((s, b) => s + Number(b.amount), 0);
  const pending = state.bills.filter((b) => b.status === "Pending").reduce((s, b) => s + Number(b.amount), 0);

  document.getElementById("statPatients").textContent = state.patients.length;
  document.getElementById("statAdmitted").textContent = `${admitted} admitted`;
  document.getElementById("statDoctors").textContent = state.doctors.length;
  document.getElementById("statAppointments").textContent = scheduled;
  document.getElementById("statCompletedAppts").textContent = `${completed} completed`;
  document.getElementById("statCollectedBill").textContent = `৳${collected.toLocaleString()}`;
  document.getElementById("statPendingBill").textContent = `৳${pending.toLocaleString()} pending`;

  const tbody = document.getElementById("recentApptsBody");
  const recent = [...state.appointments].reverse().slice(0, 5);
  if (!recent.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">No appointments yet.</td></tr>`;
    return;
  }
  tbody.innerHTML = recent.map((a) => {
    const pat = state.patients.find((x) => x.id === a.patientId);
    const doc = state.doctors.find((x) => x.id === a.doctorId);
    return `
      <tr>
        <td>${pat ? pat.name : "Deleted Patient"}</td>
        <td>${doc ? doc.name : "Deleted Doctor"}</td>
        <td>${a.datetime.replace("T", " ")}</td>
        <td>${a.reason}</td>
        <td><span class="badge badge-${a.status.toLowerCase()}">${a.status}</span></td>
      </tr>
    `;
  }).join("");
}

function renderPatients() {
  const search = document.getElementById("patientSearch").value.toLowerCase();
  const filtered = state.patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search) ||
      p.code.toLowerCase().includes(search) ||
      p.phone.toLowerCase().includes(search) ||
      p.blood.toLowerCase().includes(search)
  );
  const tbody = document.getElementById("patientsTableBody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="empty-cell">No patients found.</td></tr>`;
    return;
  }
  tbody.innerHTML = filtered.map((p) => `
    <tr>
      <td>${p.code}</td>
      <td><strong>${p.name}</strong></td>
      <td>${p.age} / ${p.gender}</td>
      <td>${p.blood}</td>
      <td>${p.phone}</td>
      <td><span class="badge badge-${p.status.toLowerCase()}">${p.status}</span></td>
      <td class="actions-cell">
        <button class="btn btn-sm btn-outline" onclick="editPatient('${p.id}')">Edit</button>
        <button class="btn btn-sm btn-danger-outline" onclick="deletePatient('${p.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
}

function renderDoctors() {
  const search = document.getElementById("doctorSearch").value.toLowerCase();
  const filtered = state.doctors.filter(
    (d) => d.name.toLowerCase().includes(search) || d.dept.toLowerCase().includes(search)
  );
  const tbody = document.getElementById("doctorsTableBody");
  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="empty-cell">No doctors found.</td></tr>`;
    return;
  }
  tbody.innerHTML = filtered.map((d) => `
    <tr>
      <td><strong>${d.name}</strong></td>
      <td>${d.dept}</td>
      <td>${d.schedule}</td>
      <td>৳${Number(d.fee).toLocaleString()}</td>
      <td class="actions-cell">
        <button class="btn btn-sm btn-outline" onclick="editDoctor('${d.id}')">Edit</button>
        <button class="btn btn-sm btn-danger-outline" onclick="deleteDoctor('${d.id}')">Delete</button>
      </td>
    </tr>
  `).join("");
}

function renderAppointmentSelectors() {
  const pSel = document.getElementById("apptPatientSelect");
  const dSel = document.getElementById("apptDoctorSelect");
  const bSel = document.getElementById("billPatientSelect");

  const pOpts = state.patients.map((p) => `<option value="${p.id}">${p.code} — ${p.name}</option>`).join("")
    || `<option value="">No patients</option>`;
  pSel.innerHTML = pOpts;
  bSel.innerHTML = pOpts;

  dSel.innerHTML = state.doctors.map((d) => `<option value="${d.id}">${d.name} (${d.dept})</option>`).join("")
    || `<option value="">No doctors</option>`;
}

function renderAppointments() {
  const tbody = document.getElementById("appointmentsTableBody");
  if (!state.appointments.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">No appointments booked.</td></tr>`;
    return;
  }
  tbody.innerHTML = [...state.appointments].reverse().map((a) => {
    const pat = state.patients.find((x) => x.id === a.patientId);
    const doc = state.doctors.find((x) => x.id === a.doctorId);
    return `
      <tr>
        <td><strong>${pat ? pat.name : "Deleted Patient"}</strong></td>
        <td>${doc ? doc.name : "Deleted Doctor"}</td>
        <td>${a.datetime.replace("T", " ")}</td>
        <td>${a.reason}</td>
        <td><span class="badge badge-${a.status.toLowerCase()}">${a.status}</span></td>
        <td>
          ${a.status === "Scheduled"
            ? `<button class="btn btn-sm btn-primary" onclick="completeAppt('${a.id}')">Complete</button>`
            : `<span style="color:var(--muted);font-size:0.82rem;">Done</span>`}
        </td>
      </tr>
    `;
  }).join("");
}

function renderBilling() {
  const tbody = document.getElementById("billingTableBody");
  if (!state.bills.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-cell">No invoices yet.</td></tr>`;
    return;
  }
  tbody.innerHTML = [...state.bills].reverse().map((b) => {
    const pat = state.patients.find((x) => x.id === b.patientId);
    return `
      <tr>
        <td>${b.invoice}</td>
        <td><strong>${pat ? pat.name : "Deleted Patient"}</strong></td>
        <td>${b.service}</td>
        <td>৳${Number(b.amount).toLocaleString()}</td>
        <td><span class="badge badge-${b.status.toLowerCase()}">${b.status}</span></td>
        <td>
          ${b.status === "Pending"
            ? `<button class="btn btn-sm btn-primary" onclick="markBillPaid('${b.id}')">Mark Paid</button>`
            : `<span style="color:var(--muted);font-size:0.82rem;">Settled</span>`}
        </td>
      </tr>
    `;
  }).join("");
}

// Actions
window.editPatient = (id) => {
  const p = state.patients.find((x) => x.id === id);
  if (!p) return;
  document.getElementById("patientModalTitle").textContent = "Edit Patient";
  document.getElementById("patientDocIdInput").value = p.id;
  document.getElementById("patientCodeInput").value = p.code;
  document.getElementById("patientBloodInput").value = p.blood;
  document.getElementById("patientNameInput").value = p.name;
  document.getElementById("patientAgeInput").value = p.age;
  document.getElementById("patientGenderInput").value = p.gender;
  document.getElementById("patientPhoneInput").value = p.phone;
  document.getElementById("patientStatusInput").value = p.status;
  document.getElementById("patientModal").classList.add("open");
};

window.deletePatient = (id) => {
  if (!confirm("Delete this patient record?")) return;
  state.patients = state.patients.filter((p) => p.id !== id);
  saveState();
  renderAll();
  showToast("Patient removed.");
};

window.editDoctor = (id) => {
  const d = state.doctors.find((x) => x.id === id);
  if (!d) return;
  document.getElementById("doctorModalTitle").textContent = "Edit Doctor";
  document.getElementById("doctorIdInput").value = d.id;
  document.getElementById("doctorNameInput").value = d.name;
  document.getElementById("doctorDeptInput").value = d.dept;
  document.getElementById("doctorScheduleInput").value = d.schedule;
  document.getElementById("doctorFeeInput").value = d.fee;
  document.getElementById("doctorModal").classList.add("open");
};

window.deleteDoctor = (id) => {
  if (!confirm("Remove this doctor?")) return;
  state.doctors = state.doctors.filter((d) => d.id !== id);
  saveState();
  renderAll();
  showToast("Doctor removed.");
};

window.completeAppt = (id) => {
  const a = state.appointments.find((x) => x.id === id);
  if (!a) return;
  a.status = "Completed";
  saveState();
  renderAll();
  showToast("Appointment marked completed.");
};

window.markBillPaid = (id) => {
  const b = state.bills.find((x) => x.id === id);
  if (!b) return;
  b.status = "Paid";
  saveState();
  renderAll();
  showToast("Invoice marked Paid.");
};

// Events
document.querySelectorAll(".nav-btn").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
document.querySelectorAll("[data-goto]").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.goto)));
document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => document.getElementById(b.dataset.close).classList.remove("open")));
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));

function openAddPatientModal() {
  document.getElementById("patientModalTitle").textContent = "Register Patient";
  document.getElementById("patientForm").reset();
  document.getElementById("patientDocIdInput").value = "";
  document.getElementById("patientModal").classList.add("open");
}
document.getElementById("quickAddPatientBtn").addEventListener("click", openAddPatientModal);
document.getElementById("openAddPatientModal").addEventListener("click", openAddPatientModal);

document.getElementById("openAddDoctorModal").addEventListener("click", () => {
  document.getElementById("doctorModalTitle").textContent = "Add Doctor";
  document.getElementById("doctorForm").reset();
  document.getElementById("doctorIdInput").value = "";
  document.getElementById("doctorModal").classList.add("open");
});

document.getElementById("patientForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("patientDocIdInput").value;
  const record = {
    code: document.getElementById("patientCodeInput").value.trim(),
    blood: document.getElementById("patientBloodInput").value,
    name: document.getElementById("patientNameInput").value.trim(),
    age: Math.max(0, Number(document.getElementById("patientAgeInput").value)),
    gender: document.getElementById("patientGenderInput").value,
    phone: document.getElementById("patientPhoneInput").value.trim(),
    status: document.getElementById("patientStatusInput").value
  };
  if (id) {
    Object.assign(state.patients.find((x) => x.id === id), record);
    showToast("Patient updated.");
  } else {
    state.patients.push({ id: "p" + Date.now(), ...record });
    showToast("Patient registered.");
  }
  saveState();
  renderAll();
  document.getElementById("patientModal").classList.remove("open");
});

document.getElementById("doctorForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const id = document.getElementById("doctorIdInput").value;
  const record = {
    name: document.getElementById("doctorNameInput").value.trim(),
    dept: document.getElementById("doctorDeptInput").value.trim(),
    schedule: document.getElementById("doctorScheduleInput").value.trim(),
    fee: Math.max(0, Number(document.getElementById("doctorFeeInput").value))
  };
  if (id) {
    Object.assign(state.doctors.find((x) => x.id === id), record);
    showToast("Doctor updated.");
  } else {
    state.doctors.push({ id: "d" + Date.now(), ...record });
    showToast("Doctor added.");
  }
  saveState();
  renderAll();
  document.getElementById("doctorModal").classList.remove("open");
});

document.getElementById("apptForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const patientId = document.getElementById("apptPatientSelect").value;
  const doctorId = document.getElementById("apptDoctorSelect").value;
  const datetime = document.getElementById("apptDateInput").value;
  const reason = document.getElementById("apptReasonInput").value.trim();
  if (!patientId || !doctorId) return;

  state.appointments.push({ id: "a" + Date.now(), patientId, doctorId, datetime, reason, status: "Scheduled" });
  e.target.reset();
  saveState();
  renderAll();
  showToast("Appointment booked.");
});

document.getElementById("billingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const patientId = document.getElementById("billPatientSelect").value;
  const service = document.getElementById("billServiceInput").value.trim();
  const amount = Math.max(0, Number(document.getElementById("billAmountInput").value));
  if (!patientId) return;

  state.bills.push({
    id: "b" + Date.now(),
    invoice: "INV-" + Math.floor(1000 + Math.random() * 9000),
    patientId,
    service,
    amount,
    status: "Pending"
  });
  e.target.reset();
  saveState();
  renderAll();
  showToast("Invoice created.");
});

document.getElementById("patientSearch").addEventListener("input", renderPatients);
document.getElementById("doctorSearch").addEventListener("input", renderDoctors);

document.getElementById("themeToggle").addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  document.getElementById("themeToggle").textContent = next === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
});

document.getElementById("resetDemoBtn").addEventListener("click", () => {
  if (!confirm("Reset all hospital data back to demo records?")) return;
  state = seedData();
  saveState();
  renderAll();
  showToast("Demo data restored.");
});

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "carepulse-backup.json";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("importJsonInput").addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (Array.isArray(parsed.patients) && Array.isArray(parsed.doctors) && Array.isArray(parsed.appointments) && Array.isArray(parsed.bills)) {
        state = parsed;
        saveState();
        renderAll();
        showToast("Backup imported successfully.");
      } else {
        showToast("Invalid JSON structure.");
      }
    } catch {
      showToast("Failed to parse JSON file.");
    }
  };
  reader.readAsText(file);
  e.target.value = "";
});

renderAll();
