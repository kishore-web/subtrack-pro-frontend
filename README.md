# Subscription Tracker 📊

A modern, elegant web application built with React, TypeScript, and Tailwind CSS to help you manage all your online subscriptions in one place.

## ✨ Features

- **Add & Manage Subscriptions**: Add new subscriptions with service name, category, price, renewal date, and billing cycle
- **Visual Dashboard**: Beautiful charts showing spending by category and subscription counts
- **Smart Renewal Tracking**: Color-coded indicators for upcoming renewals (expired, due soon, active)
- **Search & Filter**: Find subscriptions quickly with search bar and category filtering
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Local Storage**: Your data persists even after browser refresh
- **Modern UI**: Glassmorphism design with smooth animations and gradients
- **Demo Data**: Pre-populated with sample subscriptions for immediate testing

## 🎨 Design Highlights

- **Glassmorphism Cards**: Blurred white backgrounds with subtle shadows
- **Gradient Background**: Beautiful slate-to-indigo gradient
- **Smooth Animations**: Powered by Framer Motion for delightful interactions
- **Color-Coded Categories**: Each subscription category has its own color theme
- **Responsive Grid Layout**: Adapts seamlessly to different screen sizes

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Lucide React** for icons

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd subscription-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🚀 Usage

### Adding a Subscription
1. Click the "Add Subscription" button in the header
2. Fill in the subscription details:
   - Service Name (e.g., Netflix, Spotify)
   - Category (Entertainment, Productivity, Tools, etc.)
   - Price and currency
   - Renewal date
   - Billing cycle (Monthly/Yearly)
3. Click "Add Subscription" to save

### Managing Subscriptions
- **Edit**: Click the edit icon on any subscription card
- **Delete**: Click the trash icon to remove a subscription
- **Search**: Use the search bar to find specific subscriptions
- **Filter**: Filter by category using the dropdown

### Understanding the Dashboard
- **Stats Overview**: Shows monthly/yearly totals and active subscription count
- **Charts**: Visual representation of spending by category
- **Renewal Status**: Color indicators show subscription renewal urgency
  - 🔴 Red: Expired
  - 🟠 Orange: Due within 7 days
  - 🟢 Green: Active

## 📁 Project Structure

```
subscription-tracker/
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── SubscriptionCard.tsx
│   │   ├── AddSubscriptionModal.tsx
│   │   ├── Charts.tsx
│   │   ├── StatsOverview.tsx
│   │   └── SearchAndFilter.tsx
│   ├── types/              # TypeScript type definitions
│   │   └── subscription.ts
│   ├── utils/              # Utility functions and constants
│   │   ├── constants.ts
│   │   └── helpers.ts
│   ├── App.tsx             # Main application component
│   ├── main.tsx           # Application entry point
│   └── index.css          # Global styles and Tailwind imports
├── public/                # Static assets
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🎯 Demo Data

The app comes pre-loaded with sample subscriptions:
- Netflix (Entertainment)
- Spotify (Music)
- ChatGPT Plus (Productivity)
- Canva Pro (Tools)
- Coursera Plus (Education)

## 🔧 Customization

### Adding New Categories
Edit `src/types/subscription.ts` to add new categories:
```typescript
export type Category = 
  | 'Entertainment'
  | 'Productivity'
  | 'YourNewCategory'
  // ... other categories
```

Then update the color mappings in `src/utils/constants.ts`.

### Changing Currency
The app supports ₹, $, and € currencies. You can modify the currency type in `src/types/subscription.ts` to add more options.

## 📱 Responsive Design

- **Mobile**: Single column layout with optimized touch targets
- **Tablet**: Two-column layout for subscription cards
- **Desktop**: Three-column layout with full dashboard view

## 🎨 Color Scheme

- **Primary**: Blue to Indigo gradient
- **Success**: Green tones for active status
- **Warning**: Orange tones for due-soon notifications
- **Error**: Red tones for expired subscriptions
- **Background**: Slate to Indigo gradient

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Made with ❤️ using React & Tailwind CSS | © 2024 SubTrack Pro
# subtrack-pro-frontend
