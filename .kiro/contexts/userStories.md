## 🎯 Goal
Build a frontend-only interactive module demonstrating the Observer Pattern using React, Next.js, Material UI, and Framer Motion.

No backend required, but design in a way that backend integration can be added later.

---

## 🧩 Functional Requirements

### 1. Core Entities
- Publisher
  - Has a “Trigger Event” button
- Subscribers
  - List of dynamic components
  - Each subscriber reacts when event is triggered

---

### 2. User Actions
- Add Subscriber
- Remove Subscriber
- Trigger Event

---

### 3. Visual Behavior
When event is triggered:
- Publisher emits signal (animation)
- Signal propagates to all subscribers
- Each subscriber animates (e.g., color change, pulse, movement)

---

## 🏗️ Technical Requirements

### 📁 Module Structure

modules/observer/
├── components/
│   ├── Publisher.tsx
│   ├── Subscriber.tsx
│
├── logic/
│   └── useObserver.ts
│
├── animations/
│   └── animations.ts
│
└── ObserverScene.tsx

---

## 🧠 State Management

Create a custom hook: useObserver.ts

Responsibilities:
- Maintain list of subscribers
- Handle subscription/unsubscription
- Handle event dispatch

Example:

type Subscriber = {
  id: string;
  name: string;
};

Expose:

{
  subscribers,
  addSubscriber,
  removeSubscriber,
  notifySubscribers
}

---

## 🎮 UI Structure

ObserverScene.tsx:
- Layout using Material UI
- Sections:
  - Top: Publisher
  - Middle: Animation space
  - Bottom: Subscribers list

---

## 🎬 Animation Requirements

Use Framer Motion

Publisher:
- Pulse animation on event trigger

Signal:
- Animated line or dot moving from publisher to subscribers

Subscriber:
- React with:
  - Scale up/down OR
  - Color change OR
  - Bounce effect

---

## 🔌 Backend-Ready Design

Simulate API structure:

type EventPayload = {
  message: string;
  timestamp: number;
};

When triggering event:
- Pass payload to subscribers

---

## 🧪 Example Flow

1. User clicks “Add Subscriber”
2. New subscriber appears
3. User clicks “Trigger Event”
4. Publisher animates
5. Signal travels visually
6. All subscribers animate

---

## 🎨 UI Guidelines

- Use Material UI for:
  - Buttons
  - Layout (Box, Grid)
- Do NOT overuse MUI for animated elements
- Keep animation elements custom

---

## ⚠️ Constraints

- No backend calls
- No database
- Keep logic isolated in module
- Clean separation of logic and UI

---

## 🚀 Stretch Goals (Optional)

- Toggle subscriber active/inactive
- Different subscriber behaviors
- Event history log panel

---

## 🧠 Expected Outcome

A reusable interactive module that:
- Clearly demonstrates Observer Pattern
- Can be extended later
- Fits into a larger design pattern learning platform
