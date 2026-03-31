# Snowcool Procurement System Walkthrough

This application is a premium, full-stack procurement management tool built for **Snowcool Company**. It features role-based access, real-time status tracking, and a state-of-the-art UI.

## 🚀 Getting Started

1.  **Open the App**: Simply open `index.html` in any modern web browser.
2.  **Run with Dev Server (Optional)**:
    ```bash
    npm install serve
    npm run dev
    ```

## 🔑 Demo Credentials

| Role | Email | Password |
| :--- | :--- | :--- |
| **Employee** | `emp@snowcool.com` | `emp123` |
| **Owner** | `owner@snowcool.com` | `owner123` |

## ✨ Key Features

### 1. Employee Portal
- **Dashboard Overview**: Track total, pending, and approved requests at a glance.
- **Request Item**: Click the **"+ New Request"** button to submit a purchase request (name, quantity, reason).
- **Real-time Status**: Your requests will appear as `Pending` until processed by the Owner.

### 2. Owner Dashboard
- **Review Queue**: See all pending requests from all employees in one place.
- **Action Buttons**: Instant `Approve` or `Reject` actions.
- **Global Stats**: Monitor procurement trends across the company.

### 3. Premium UI/UX
- **Glassmorphism**: Elegant transparent cards with blur effects.
- **Dynamic Background**: Animated cyan/blue glows that respond to user presence.
- **Micro-interactions**: Smooth transitions between dashboards and modal entries.
- **Responsive Design**: Fully functional on both desktop and mobile devices.

## 🛠️ Tech Stack
- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES6+).
- **Styling**: Modern CSS Variables, Flexbox/Grid, Glassmiori effects.
- **State Management**: `localStorage` for persistent, "full-stack" feel.
- **Typography**: Inter (UI) & Outfit (Headers).
