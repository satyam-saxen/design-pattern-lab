# 🎨 Design & Experience Guidelines (Playful + Interactive)

## 🎯 Design Goal

The UI should feel:

- **Playful**
- **Interactive**
- **Slightly game-like**
- **Visually intuitive** (user should “see” the pattern, not read it)
- **Avoid corporate/dashboard-style UI**

---

## 🧠 Visual Metaphor (VERY IMPORTANT)

Represent system elements as living objects, not plain boxes:

- **Publisher** → “Source node” (center, glowing)
- **Subscribers** → “Listener nodes” (surrounding elements)
- **Event** → “Signal” (moving particle / wave)

👉 Everything should feel like a system in motion, not static UI

---

## 🎮 Layout Behavior

- Publisher at center/top
- Subscribers arranged in:
  - Circle **OR**
  - Horizontal row (with spacing)
- Space between elements for animation visibility

---

## 🎬 Animation Principles

**Use Framer Motion**

1. **Event Trigger**
   - Publisher emits pulse (scale + glow)
   - A signal (dot or wave) travels outward
2. **Signal Motion**
   - Smooth, slightly elastic motion
   - Not linear—use easing (`easeInOut`)
3. **Subscriber Reaction**
   - Each subscriber:
     - Reacts with delay (staggered effect)
     - Animates using:
       - Scale (1 → 1.2 → 1)
       - Color highlight
       - Slight bounce

---

## 🌈 Visual Style

### Colors

- **Primary:** Indigo / Blue
- **Secondary:** Pink / Purple
- **Accent:** Yellow / Green

### Shapes

- Rounded elements (`borderRadius: 16px+`)
- Avoid sharp edges

### Shadows

- Soft shadows for depth
- Glow effects for active elements

---

## 🧩 UI Components Usage

**Use Material UI ONLY for:**

- Buttons
- Layout containers
- Inputs

**DO NOT use MUI for:**

- Core animated elements
- Visual nodes (build custom)

---

## 🎯 Micro-interactions

Add delight:

- Button hover → slight scale up
- Add subscriber → fade + slide in
- Remove subscriber → shrink + fade out

---

## 🧠 Feedback System

- When event triggers:
  - Show subtle message: “Event emitted”
- When subscriber reacts:
  - Brief visual highlight

---

## 🎮 Game Feel (Light)

Make it feel like:

- A mini simulation
- Not a form or dashboard

## Important

Bad Example vs Good Example
Bad:
- Static boxes
- No animation
- Plain list UI

Good:
- Nodes with motion
- Signal flow animation
- Interactive layout

**Optional:**

- Add subtle background gradient
- Add motion even in idle state (breathing effect)

