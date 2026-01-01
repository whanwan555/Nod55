# VillagePay - Village Common Fee Payment Portal

## Overview

VillagePay is a modern web application for Thai village residents to pay common fees online. It replaces a legacy Java Swing application with a React-based web portal. The app supports multiple payment methods including PromptPay QR codes, bank transfers, and credit cards. It includes both a resident-facing payment interface and an admin dashboard for managing payments.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18/19 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Styling**: Tailwind CSS (loaded via CDN in HTML) for utility-first styling
- **Icons**: Lucide React for consistent iconography
- **State Management**: React useState hooks for local component state - no external state management library

### Component Structure
The application follows a component-based architecture with these main components:
- `Header` - Navigation and branding
- `PaymentCard` - Payment method selection (QR/Bank/Card tabs)
- `PaymentForm` - Form for submitting payment details
- `SlipUpload` - File upload for payment proof
- `AdminLogin` - PIN-based authentication for admin access
- `AdminDashboard` - Admin panel for managing payments and settings

### View Management
- Uses a simple `AppView` type (`'home' | 'admin-login' | 'admin-dashboard'`) for navigation
- No router library - views are conditionally rendered based on state

### Data Flow
- All state is managed in the root `App.tsx` component
- Configuration and bank details are stored in `constants.ts`
- Type definitions are centralized in `types.ts`
- Payment records are stored in component state (not persisted)

### Localization
- The application is entirely in Thai language
- Uses Sarabun font from Google Fonts for proper Thai text rendering

## External Dependencies

### Core Dependencies
- **React/ReactDOM**: UI framework
- **Lucide React**: Icon library
- **Vite**: Build tool and dev server
- **TypeScript**: Type safety

### External Services
- **QR Code Generation**: Uses external API (`api.qrserver.com`) for generating QR code images
- **Google Fonts**: Sarabun font for Thai language support
- **Tailwind CSS CDN**: Styling framework loaded from CDN

### Data Storage
- Currently no database integration - all data is stored in React state
- Payment records, app configuration, and admin PIN are ephemeral
- A database solution (like PostgreSQL with Drizzle) would be needed for production persistence

### Authentication
- Simple PIN-based authentication for admin access
- Default PIN is hardcoded as '1234'
- No external auth provider integration

### Note on Duplicate Structure
There are two similar directory structures (`src/` and `villagepay/`) containing the same components. The `villagepay/` directory appears to be the more complete version with additional features in the admin dashboard. Consider consolidating to a single source directory.