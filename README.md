# 📊 AttendIQ — Modern Student Attendance Calculator & Predictor

![AttendIQ Banner](public/favicon.svg)

> **"Attendance, Made Simple."**  
> Track your attendance, predict where you'll stand, and know exactly how many classes you need to attend.

**AttendIQ** is a startup-quality student attendance intelligence application designed to calculate current percentages, compute consecutive classes needed to recover from low attendance, determine safe bunk margins, simulate future semester scenarios, and manage individual course records with real-time analytics.

---

## ✨ Key Features

- 🧮 **Core Attendance Calculator**: Instant calculation of current attendance percentage with automatic validation and smart-syncing of conducted, attended, and missed classes.
- 🎯 **"How Many Classes Do I Need?" (Bunk Recovery Engine)**: Computes the exact minimum number of consecutive upcoming classes you must attend to reach targets like 75%, 80%, 85%, or 90%.
- 🏖️ **"How Many Can I Safely Miss?" (Bunk Margin Optimizer)**: Mathematically computes how many upcoming classes you can afford to skip without dropping below required criteria.
- 🔮 **Future Attendance Scenario Simulator**: "Plan Your Attendance" by simulating upcoming class schedules and forecasting your projected attendance trajectory with Before vs After comparisons.
- 📚 **Subject-Wise Semester Manager**:
  - Add, edit, and delete individual courses (DBMS, DSA, OS, CN, Math, etc.).
  - 1-click **+1 Present** and **+1 Absent** buttons for daily tracking.
  - Overall aggregate semester attendance health banner.
  - Filter by Safe, Warning, and Critical status.
  - Export full attendance records to CSV spreadsheet.
  - `localStorage` persistence — never lose your attendance records on refresh.
- 💡 **Smart Insights Engine**: Dynamic, personalized actionable recommendations and streak milestones.
- 📐 **Formula & Mathematical Guide**: Transparent mathematical explanations with derivations for attendance %, recovery streaks, and bunk limits.
- 🎨 **Modern SaaS UI / UX**:
  - Dark Mode & Light Mode support.
  - Interactive SVG circular attendance gauge with target threshold needle.
  - Audio micro-feedback synthesized using Web Audio API (with mute toggle).
  - Shareable formatted snapshot generator for WhatsApp, Discord, and Notion.
  - Fully responsive across desktop, tablet, and mobile devices.

---

## 🧮 Mathematical Formulas Used

### 1. Current Attendance Percentage
$$\text{Attendance } \% = \left(\frac{\text{Classes Attended } (A)}{\text{Total Conducted Classes } (T)}\right) \times 100$$

### 2. Classes Needed to Reach Target $R\%$ ($x$)
$$\frac{A + x}{T + x} \times 100 \ge R \implies x = \left\lceil \frac{R \cdot T - 100 \cdot A}{100 - R} \right\rceil$$

### 3. Safe Bunk Margin ($y$)
$$\frac{A}{T + y} \times 100 \ge R \implies y = \left\lfloor \frac{100 \cdot A - R \cdot T}{R} \right\rfloor$$

---

## 🚀 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS + Glassmorphism tokens
- **Icons**: Lucide React
- **Animations & Effects**: Canvas Confetti, Web Audio API

---

## 📦 Getting Started Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/1nx24cs030deepika-cyber/Attandancepredict.git
   cd Attandancepredict
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local dev server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🔒 Privacy

AttendIQ is **100% client-side**. All calculations, subject logs, and preferences are stored locally on your device in your browser's `localStorage`. No personal data is sent to external servers.

---

## 📄 License

MIT License © 2026 AttendIQ
