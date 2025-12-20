# GitKeeper 🧙‍♂️🗝️

> **"You shall not pass... without a license file."**

**GitKeeper** is an interactive decision support tool designed to guide University students, faculty, and staff through the labyrinth of export controls, IP evaluation, data classification, and GitHub policies.


<img width="788" height="875" alt="image" src="https://github.com/user-attachments/assets/2a5e486e-9ff1-4466-956e-d3dc757e4a41" />


It turns a 10-page guidance document (Version 3) into a simple, click-through wizard that tells you exactly what to do, which license to pick, and whether you need to talk to a lawyer before pushing `git push origin main`.

---

## 🚀 The Tech Stack

We chose a robust, type-safe stack designed for maintainability and correctness. We don't want runtime errors in a compliance tool.

*   **Framework:** [Next.js 14+](https://nextjs.org/) (App Router)
*   **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict mode enabled)
*   **State Machine:** [XState](https://stately.ai/docs/xstate)
    *   *Why?* The decision tree is complex. XState manages the logic flow (The "Mermaid" diagram) independently of the UI. This prevents "dead ends" and makes the logic visualizable and testable.
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
    *   *Why?* Accessible, professional, pre-built components (Steppers, Cards, Alerts) that look like a serious institutional tool but feel modern.
*   **Icons:** [Lucide React](https://lucide.dev/)
*   **Deployment:** Static Export (runs anywhere, no backend required) or Vercel.

---

## 🧠 How It Works (The Logic)

The application logic follows the **Version 3 Guidance Document** strictly. It distinguishes between two primary user archetypes:

1.  **The Employee/Researcher (IP Steward):**
    *   Follows the mandatory **5-Step Public Release Process**.
    *   Enforces "Public Data Only" checks.
    *   Generates specific "Proprietary/Inspection Only" license text for private repos.
    *   Guides through IP Disclosure and Cybersecurity reviews.

2.  **The Student (IP Owner):**
    *   Encourages public contributions for career growth.
    *   Educates on "Resume building" via GitHub contribution graphs.
    *   Clarifies that they own their code (unless paid/using university resources).

### The Workflow
The app implements the following state machine (as visualized in our internal docs):

```mermaid
graph TD
    Start --> Check_Employment
    Check_Employment -->|University Project| IP_Steward_Path
    Check_Employment -->|Personal Project| Student_Path
    
    IP_Steward_Path --> Data_Security_Check
    Data_Security_Check -->|Confidential Data| HARD_STOP
    Data_Security_Check -->|Public Data| Intent_Check
    
    Intent_Check -->|Keep Private| Generate_Proprietary_License
    Intent_Check -->|Make Public| Five_Step_Process
    
    Five_Step_Process --> Step1_Consultation
    Step1_Consultation --> Step2_Disclosure
    Step2_Disclosure --> Step3_CyberReview
    Step3_CyberReview --> Step4_Approval
    Step4_Approval --> Step5_Release
```

---

## 🛠️ Project Structure

We separate the **Policy Logic** from the **UI Components**. If the lawyers change the policy, you edit the State Machine, not the React components.

```bash
/src
  /app              # Next.js App Router pages
  /components       # React UI components (StepWizard, LicenseGenerator)
  /machines         # XState Machines (The brain of the operation)
    └── policyMachine.ts  <-- EDIT THIS IF POLICY CHANGES
  /lib              # Utilities
    └── generateLicense.ts # Logic for generating the LICENSE text
  /types            # TypeScript definitions
```

## 🚦 Getting Started

### Prerequisites
*   Node.js 18+
*   npm or pnpm

### Installation

1.  Clone the repo:
    ```bash
    git clone https://github.com/my-org/gitkeeper.git
    ```
2.  Install dependencies:
    ```bash
    cd gitkeeper
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
4.  Open `http://localhost:3000` in your browser.

---

## 📝 Configuration & Customization

### Updating the Policy Logic
The core decision tree resides in `src/machines/policyMachine.ts`. This file uses XState to define:
*   **States:** (e.g., `checking_employment`, `step_3_review`)
*   **Events:** (e.g., `USER_IS_STUDENT`, `DATA_IS_CONFIDENTIAL`)
*   **Guards:** Conditions that prevent moving to the next step without valid input.

### Updating License Templates
If Legal updates the required text for the "Proprietary" or "Inspection Only" licenses (Section 4 of the guidance), update:
`src/lib/templates/proprietaryLicense.ts`

### Changing Contact Info
University contact emails  are stored in `src/config/constants.ts`.

---

## 🛡️ Key Features Implemented (Version 3 Compliance)

*   **Terminology Safety:** Replaces "IP Owner" with "**IP Steward**" for employee flows to avoid trigger words.
*   **Mandatory License Generation:** Even for private repos, the tool generates the specific "Copyright [Year]... Proprietary... Inspection only" text required by Section 4.
*   **The "Cybersecurity" Gate:** Specifically asks if the code touches PII or restricted data before allowing the user to proceed to the public release steps.
*   **Career Encouragement:** A dedicated "Why should I publish?" modal for students that highlights the importance of the Contribution Graph for recruiters (Section 5).

---

## 🤝 Contributing

1.  Fork it.
2.  Create your feature branch (`git checkout -b feature/new-lawyer-requirement`).
3.  Commit your changes (`git commit -m 'Added support for new export control list'`).
4.  Push to the branch (`git push origin feature/new-lawyer-requirement`).
5.  Create a new Pull Request.

**Note:** Please do not change the "Proprietary License" text without a signed note from the IP Office. 

---

## 📜 License

This project is licensed under the MIT License - see the `LICENSE` file for details. 

*(Wait, did you check GitKeeper before adding that license file?)* 😉
