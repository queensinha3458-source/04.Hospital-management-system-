 <div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0284C7&height=200&section=header&text=CarePulse&fontSize=60&fontColor=ffffff&desc=Hospital%20Management%20System&descAlignY=62" width="100%" alt="CarePulse — Hospital Management System" />

**Patients, doctors, appointments and billing, all managed right in your browser.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[Features](#-features) • [How It Works](#-how-it-works) • [Quick Start](#-quick-start) • [Roadmap](#-roadmap)

</div>

> [!WARNING]
> This is a learning and demo project. Do not enter real patient information.

---

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 📊 Dashboard
Patients, admissions, doctors, scheduled and completed appointments, collected and pending bills, and five latest appointments.

</td>
<td width="50%" valign="top">

### 🏥 Patients
Register, edit, delete and search records with age, gender, blood group and admission status.

</td>
</tr>
<tr>
<td valign="top">

### 🩺 Doctors
Manage doctors with department, schedule and consultation fee, and search by name or department.

</td>
<td valign="top">

### 📅 Appointments
Book a patient with a doctor for a date, time and reason, then mark the visit completed.

</td>
</tr>
<tr>
<td valign="top">

### 💳 Billing
Create invoices, track Paid and Pending status and mark invoices as paid. Amounts are in ৳.

</td>
<td valign="top">

### 🎨 Experience
Light and dark themes, mobile-friendly layout, JSON backup and restore, and demo data reset.

</td>
</tr>
</table>

---

## 🔄 How It Works

```mermaid
flowchart LR
    A[🏥 Register Patient] --> C[📅 Book Appointment]
    B[🩺 Add Doctor] --> C
    C --> D[✅ Complete Visit]
    A --> E[🧾 Create Invoice]
    E --> F{Paid?}
    F -- Yes --> G[💰 Collected]
    F -- No --> H[⏳ Pending]
```

---

## 🚀 Quick Start

No installation or build step is needed.

```bash
git clone https://github.com/queensinha3458-source/04.Hospital-management-system-.git
cd 04.Hospital-management-system-
```

Open `index.html` in a modern browser. Sample data is loaded on first run.

<details>
<summary><b>🌐 Deploy with GitHub Pages</b></summary>
<br>

1. Go to **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select `main` and `/ (root)`, then click **Save**.

</details>

<details>
<summary><b>📁 Project Structure</b></summary>
<br>

| File         | Purpose                        |
|--------------|--------------------------------|
| `index.html` | Layout, views and modals       |
| `style.css`  | Themes and responsive styles   |
| `script.js`  | App logic, rendering, storage  |
| `README.md`  | Documentation                  |

</details>

<details>
<summary><b>⚠️ Known Limitations</b></summary>
<br>

- Data is stored unencrypted in the current browser (`localStorage`).
- There is no login or user role system.
- The theme choice resets on reload.
- Input and imported files are not sanitized, so only import backups you trust.
- Duplicate patient IDs and double bookings are not blocked.
- Invoice numbers are random, so they can repeat.
- Deleting a patient or doctor leaves their linked records behind.
- Demo appointment times are generated in UTC and may differ from local time.

</details>

---

## 🎯 Roadmap

- [ ] Sanitize user input and imported data
- [ ] Block duplicate IDs and double bookings
- [ ] Use sequential invoice numbers
- [ ] Protect patients and doctors with linked records
- [ ] Add authentication, backend and encrypted storage

---

<div align="center">

### 🤝 Contributions are welcome

Fork the repository, create a branch and open a pull request.

**Made by [queensinha3458-source](https://github.com/queensinha3458-source)**

⭐ Star this repository if you find it useful

</div>
