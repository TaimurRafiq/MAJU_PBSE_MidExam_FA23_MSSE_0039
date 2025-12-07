# AI Usage Log

## 1. Tools Used

- **Tool Name:** Gemini (Google)
- **Version/Model:** Gemini Advanced / Pro 1.5
- **Purpose:** Used as a "Co-pilot" and "Thought Partner" to brainstorm structure, draft Markdown documentation, generate React code, and format deliverables for the "Best-Fit Car Finder" project.

## 2. Prompt History & Usage

### Prompt 01: Context Setting & Problem Definition

- **Prompt Summary:** "Read that paper... I choose Best-Fit Car Finder option... go with deliverable A"
- **Purpose:** To feed the exam PDF content to the AI and generate the initial "Problem Statement" based on specific exam constraints.
- **Output Generated:** Drafted `ProblemStatement.md` identifying pain points (decision paralysis) and scope (static catalog).

### Prompt 02: Architecture & Use Cases

- **Prompt Summary:** "Now go for B... UseCases.md + short design"
- **Purpose:** To generate detailed use cases and a high-level data flow description strictly following the exam rubric.
- **Output Generated:** Drafted `UseCases.md` with 3 actors/flows and a simple Input-Process-Output design pattern.

### Prompt 03: Test Planning

- **Prompt Summary:** "Now skip Deliverable C and go for Deliverable D"
- **Purpose:** To skip the coding phase temporarily and move to the Test Plan documentation to establish testing criteria early.
- **Output Generated:** Drafted initial `TestPlan.md` with positive, negative, and edge case scenarios.

### Prompt 04: Formatting Refinement

- **Prompt Summary:** "Need in this format... [User provided a specific table example]"
- **Purpose:** To align the AI's output with a specific visual format (Markdown Table) required for better readability.
- **Output Generated:** Re-formatted `TestPlan.md` into a clean, readable table structure matching the user's template.

### Prompt 05: Product Vision

- **Prompt Summary:** "Go for Deliverable F... UI-Sketch-and-Vision"
- **Purpose:** To visualize the future product beyond the MVP.
- **Output Generated:** Created `UI-Sketch-and-Vision.md` using ASCII wireframes to depict "Smart Onboarding" and "Justification Cards."

### Prompt 06: Roadmap & Tech Stack Switch

- **Prompt Summary:** "Go for Deliverable G... replace Python with React"
- **Purpose:** To outline the product lifecycle and explicitly change the MVP technology stack from a Python Script to a React Web App.
- **Output Generated:** Drafted `ReleaseRoadmap.md` with a phased plan (Stabilization -> Market Integration) focused on React.js.

### Prompt 07: MVP Code Generation

- **Prompt Summary:** "Go for Deliverable C with the React... add attractive App.css"
- **Purpose:** To generate the actual working code for the MVP.
- **Output Generated:** Generated `App.js` (Logic), `cars.json` (Data), and `App.css` (Styling) ready for a standard `create-react-app` environment.

## 3. Reflection on AI Usefulness & Limitations

### Usefulness (The "Wins")

- **Rapid Prototyping:** The AI successfully switched contexts from Python to React instantly, generating a complete folder structure (`src/data`, `App.js`, `App.css`) that would have taken hours to code manually.
- **Visual Enhancement:** When asked for "attractive" CSS, the AI provided professional styling (cards, shadows, rounded corners) that elevated the MVP quality above a standard homework submission.
- **Formatting Compliance:** The AI strictly adhered to the "Deliverable A-G" structure required by the exam paper, ensuring no section was missed.

### Limitations & Risks

- **Environment Dependency:** While the AI generated the React code, it cannot install the dependencies (`npm install`). If I did not already have Node.js installed, the code would be useless. The AI assumes a working development environment.
- **Context Hallucination Risk:** Initially, the AI assumed a Command Line Interface (CLI). I had to explicitly intervene (Prompt 06) to pivot to a Web Interface (React). Without this human guidance, the deliverables would have remained in Python.
- **Static Data:** The AI generated a `cars.json` file with static data. In a real-world scenario, this data would quickly become outdated (prices change weekly), but the AI cannot fetch live data for the code it generates.
