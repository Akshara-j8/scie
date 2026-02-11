# PhysiVerse Build Plan

## Project Setup
- [x] Create 'physiverse' directory in current working directory
- [x] Create 'frontend' subdirectory inside 'physiverse'
- [x] Create 'backend' subdirectory inside 'physiverse'
- [ ] Initialize Next.js frontend with TypeScript, Tailwind CSS, App Router
- [ ] Set up FastAPI backend with virtual environment and dependencies

## Phase 1 - Core Engine
- [x] Implement AI Parser module (simple NLP for extracting entities from text)
- [x] Implement Projectile Physics Engine (calculate trajectories, x(t), y(t), etc.)
- [x] Create Simulation API (POST /simulate endpoint)
- [ ] Add Canvas Animation component (using Three.js for visualizations)

## Phase 2 - Platform Structure
- [ ] Build Home Page (topic selection cards)
- [ ] Build Topic Pages (lessons and problems)
- [ ] Create Lesson Components (explanations, simulations, parameter sliders)
- [ ] Implement Problem System (LeetCode-style with answer evaluation)

## Phase 3 - Dashboard
- [ ] Set up Database (SQLite for users, problems, attempts)
- [ ] Implement Streak Logic
- [ ] Add Heatmap Calendar
- [ ] Calculate Accuracy Stats and Badges

## Phase 4 - Advanced
- [ ] Add AI Explanations
- [ ] Support multiple physics types (circular motion, free fall, etc.)
- [ ] Implement Compare Mode
- [ ] Add Multi-planet simulations

## Integration
- [ ] Connect frontend to backend APIs
- [ ] Ensure real-time simulations and user tracking
- [ ] Handle cross-origin requests

## Followup Steps
- [ ] Install dependencies (Node.js for frontend, Python for backend)
- [ ] Test individual components (simulations, API endpoints)
- [ ] Run the full app locally (frontend on port 3000, backend on 8000)
- [ ] Ensure cross-origin for API calls
