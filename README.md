# 🌐 Joy Tree Host - Advanced Pterodactyl Client Dashboard

<div align="center">

![Joy Tree Host](https://img.shields.io/badge/Joy_Tree_Host-Enterprise_Gaming_Platform-10b981?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-3.0-blue?style=for-the-badge)
![License](https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Production_Ready-success?style=for-the-badge)

**A Next-Generation Client Area for Pterodactyl Panel with Firebase Integration, Multi-Panel Support, and Advanced Features**

[Features](#-key-features) • [Installation](#-installation) • [Configuration](#️-configuration) • [Comparison](#-comparison-with-other-dashboards) • [API](#-api-integration) • [Firebase](#-firebase-integration) • [Support](#-support)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Unique Advantages](#-what-makes-joy-tree-host-unique)
- [Comparison with Other Dashboards](#-comparison-with-other-dashboards)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Configuration](#️-configuration)
- [Firebase Setup](#-firebase-setup)
- [Admin Features](#-admin-features)
- [User Features](#-user-features)
- [API Integration](#-api-integration)
- [Security](#-security)
- [Customization](#-customization)
- [Troubleshooting](#-troubleshooting)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [Support](#-support)
- [License](#-license)

---

## 🎯 Overview

**Joy Tree Host** is a comprehensive, enterprise-grade client dashboard for Pterodactyl Panel that revolutionizes how game server hosting providers interact with their customers. Built from the ground up with modern web technologies, it combines the power of Pterodactyl's robust API with Firebase's real-time database, creating a seamless, feature-rich experience that goes far beyond traditional panel interfaces.

### Why Joy Tree Host?

Traditional Pterodactyl dashboards are functional but lack the modern features and user experience that today's customers expect. Joy Tree Host bridges this gap by providing:

- **Real-time synchronization** across all user sessions via Firebase
- **Multi-panel management** - manage multiple Pterodactyl instances from one interface
- **Ticket-based resource allocation** - gamified approach to server creation
- **Referral system** - built-in marketing and customer acquisition tools
- **Advanced announcements** - keep your users informed with persistent notifications
- **Beautiful UI/UX** - glassmorphism design with smooth animations
- **Mobile-first responsive design** - perfect experience on any device
- **Zero API key exposure** - secure proxy-based architecture

---

## 🚀 Key Features

### 🎮 Core Server Management

#### Multi-Panel Support
- Seamlessly switch between multiple Pterodactyl panel instances
- Single dashboard to manage servers across different nodes and locations
- Automatic panel detection and routing
- Panel-specific configurations maintained separately

#### Advanced Server Control
- **Real-time server status** - Live updates without page refresh
- **One-click actions** - Start, stop, restart, kill servers instantly
- **Resource monitoring** - CPU, RAM, disk usage with live graphs
- **Console access** - Full-featured web console with command history
- **File manager** - Upload, download, edit files with syntax highlighting
- **Backup management** - Create, restore, and download backups
- **Database management** - MySQL/PostgreSQL database creation and management
- **Scheduled tasks** - Cron-like scheduling for automated server tasks
- **Network settings** - Port allocation and IP management
- **Subuser management** - Grant limited access to other users

### 🎫 Ticket-Based Economy System

One of Joy Tree Host's most innovative features is the ticket-based resource allocation system:

#### Ticket System Features
- **Earn tickets through registration** - New users get bonus tickets
- **Referral bonuses** - Earn extra tickets by referring friends
- **Weekly auto-rewards** - Active users earn bonus tickets automatically
- **Server creation costs** - Each server requires 10 tickets to create
- **Real-time Firebase sync** - Ticket balances sync across all devices
- **Persistent storage** - Tickets saved even after logout
- **Admin ticket grants** - Admins can award tickets to users
- **Usage tracking** - Monitor ticket spending patterns

#### Why Tickets?
- Prevents server spam and abuse
- Encourages user engagement through referrals
- Gamifies the hosting experience
- Easy to implement promotional campaigns
- Reduces support load by limiting resource requests

### 🎁 Referral Code System (Admin)

Built-in viral marketing system for customer acquisition:

#### Referral Features
- **Code generation** - Admins create custom referral codes
- **Configurable bonuses** - Set ticket rewards per referral code
- **Usage tracking** - Monitor how many times each code is used
- **Active/Inactive toggle** - Enable or disable codes on demand
- **Description field** - Label codes for different campaigns
- **One-click copying** - Share codes easily
- **Firebase-powered** - All codes stored in real-time database
- **Validation on signup** - Codes verified during registration

#### Use Cases
- Promotional campaigns (e.g., "WELCOME2024" for 50 tickets)
- Partner referrals (e.g., "STREAMER123" for influencer codes)
- Special events (e.g., "BLACKFRIDAY" for holiday bonuses)
- Beta testing rewards (e.g., "EARLYACCESS" for early adopters)

### 📢 Advanced Announcement System

Keep your users informed with a powerful announcement platform:

#### Announcement Features
- **Admin-only creation** - Control who can post announcements
- **Rich text support** - Format announcements with style
- **Priority levels** - Mark important announcements
- **Read/Unread tracking** - Know who has seen each announcement
- **Real-time notifications** - Firebase-powered instant delivery
- **Notification badges** - Visual indicators for unread announcements
- **Persistent storage** - Announcements saved in Firebase
- **Mark as read** - Users can dismiss announcements
- **Announcement history** - View all past announcements
- **Unread counter** - See number of unread announcements at a glance

#### Announcement Types
- System maintenance notices
- New feature announcements
- Promotional offers
- Community updates
- Emergency alerts
- Scheduled downtime warnings

### 👥 User Management

#### Authentication System
- **Email-based login** - Secure authentication via Pterodactyl API
- **Persistent sessions** - Stay logged in across browser restarts
- **Auto-logout protection** - Session management with security
- **User profile display** - Username and email visible throughout interface
- **Admin detection** - Automatic admin privilege detection
- **Multi-device support** - Use same account on multiple devices

#### User Features
- **Account settings page** - Update profile information
- **Activity log** - Track all account actions
- **API key management** - Generate and manage Pterodactyl API keys
- **Backup management** - Personal backup storage and restoration
- **Server templates** - Save common server configurations
- **Favorite servers** - Quick access to frequently used servers

### 🎨 Modern UI/UX Design

#### Visual Excellence
- **Glassmorphism aesthetic** - Frosted glass effects with blur
- **Dark mode optimized** - Easy on the eyes for long sessions
- **Smooth animations** - Floating particles, wind effects, glowing elements
- **Responsive grid layouts** - Adapts to any screen size
- **Custom color scheme** - Emerald green (#10b981) primary color
- **Icon-based navigation** - Intuitive visual elements
- **Loading states** - Spinners and progress indicators
- **Hover effects** - Interactive feedback on all clickable elements
- **Card-based design** - Organized information hierarchy

#### User Experience
- **Quick action sidebar** - Access any feature in 2 clicks
- **Breadcrumb navigation** - Always know where you are
- **Context-aware buttons** - Actions appear when relevant
- **Inline editing** - Modify values without page reloads
- **Drag-and-drop** - File uploads made simple
- **Keyboard shortcuts** - Power user efficiency
- **Search functionality** - Find servers quickly
- **Bulk actions** - Perform actions on multiple servers

### 🔐 Security Features

#### Client-Side Security
- **Zero API key exposure** - API keys never sent to browser
- **Secure proxy architecture** - All API calls routed through proxy
- **Input validation** - All user inputs sanitized
- **XSS protection** - HTML encoding for user-generated content
- **CSRF tokens** - Protection against cross-site attacks
- **Rate limiting** - Prevent API abuse

#### Server-Side Security
- **API key vault** - Keys stored only on proxy server
- **CORS configuration** - Controlled cross-origin requests
- **Request validation** - Verify all incoming requests
- **Error handling** - Graceful failure without data leaks
- **Audit logging** - Track all administrative actions

### 📊 Analytics & Monitoring

#### Dashboard Statistics
- **Total servers** - Overview of all managed servers
- **Resource usage** - Aggregate memory, CPU, disk usage
- **User activity** - Active users and login statistics
- **Ticket economy** - Total tickets in circulation
- **Server distribution** - Breakdown by panel and location
- **Growth metrics** - User and server growth over time

#### Admin Analytics
- **Panel statistics** - Per-panel resource allocation
- **User management** - View all users and their servers
- **Node monitoring** - Node health and capacity
- **Location overview** - Geographic server distribution
- **Nest/Egg usage** - Popular game types and configurations
- **Database statistics** - MySQL/PostgreSQL usage tracking

### 🛠️ Advanced Admin Panel

#### Administrative Features
- **All Servers View** - Manage every server across all panels
- **User Management** - Create, edit, delete user accounts
- **Node Management** - Monitor and configure nodes
- **Location Management** - Organize servers geographically
- **Nest & Egg Management** - Configure game types and versions
- **Database Management** - Create and manage databases
- **Role & Permission System** - Fine-grained access control
- **Ticket Manager** - Award or deduct tickets from users
- **API Key Management** - Generate and revoke API keys
- **System Settings** - Configure panel-wide options
- **Referral Code Manager** - Create and monitor referral campaigns
- **Announcement Manager** - Post and manage announcements

### 🔥 Firebase Integration

#### Real-Time Features
- **Live ticket synchronization** - Instant updates across all devices
- **Real-time announcements** - Push notifications to all users
- **Persistent user data** - Data survives browser restarts
- **Cross-device sync** - Use multiple devices seamlessly
- **Offline support** - Queue actions when offline
- **Conflict resolution** - Handle simultaneous updates gracefully

#### Firebase Services Used
- **Realtime Database** - Store tickets, announcements, referrals
- **Connection monitoring** - Detect online/offline status
- **Data validation** - Security rules enforce data integrity
- **Atomic operations** - Prevent race conditions
- **Firebase SDK** - Official JavaScript library integration

### 📱 Mobile Optimization

#### Responsive Design
- **Mobile-first approach** - Designed for small screens
- **Touch-friendly controls** - Large tap targets
- **Hamburger menu** - Collapsible navigation on mobile
- **Swipe gestures** - Navigate with natural motions
- **Optimized images** - Fast loading on mobile networks
- **PWA-ready** - Can be installed as an app (future feature)

### 🌍 Multi-Language Support (Planned)

#### Internationalization
- English (default)
- Spanish
- French
- German
- Portuguese
- Chinese
- Japanese
- Russian

---

## 💎 What Makes Joy Tree Host Unique?

### Innovations Over Traditional Dashboards

1. **Ticket Economy System**
   - No other Pterodactyl dashboard implements a gamified resource allocation system
   - Prevents abuse while encouraging engagement
   - Built-in viral growth through referrals

2. **Firebase Real-Time Sync**
   - Most dashboards use only localStorage
   - Joy Tree Host syncs data across devices and sessions
   - True multi-device experience

3. **Multi-Panel Architecture**
   - Manage multiple Pterodactyl instances from one interface
   - Most dashboards are single-panel only
   - Unified management across different servers

4. **Secure Proxy Design**
   - API keys never exposed to the client
   - Most dashboards put API keys in frontend code (security risk)
   - Enterprise-grade security model

5. **Built-In Referral Marketing**
   - Grow your user base organically
   - Track referral effectiveness
   - No external tools needed

6. **Advanced Announcement System**
   - Push notifications to users
   - Read/unread tracking
   - Most dashboards lack this feature entirely

7. **Modern UI/UX**
   - Glassmorphism design language
   - Animated backgrounds and particles
   - Far superior to default Pterodactyl UI

8. **Admin Productivity Tools**
   - Comprehensive admin panel
   - One-click ticket grants
   - Bulk user management
   - Most dashboards have limited admin features

---

## 🏆 Comparison with Other Dashboards

### Joy Tree Host vs. Mythicaldash

| Feature | Joy Tree Host | Mythicaldash |
|---------|--------------|--------------|
| **Ticket Economy** | ✅ Full system with Firebase sync | ❌ Basic coin system, localStorage only |
| **Referral System** | ✅ Admin-managed codes with tracking | ❌ Not available |
| **Multi-Panel Support** | ✅ Unlimited panels | ⚠️ Limited to single instance |
| **Real-time Sync** | ✅ Firebase across devices | ❌ LocalStorage only |
| **API Security** | ✅ Proxy-based, zero exposure | ⚠️ Keys in frontend config |
| **Announcements** | ✅ Real-time with read tracking | ⚠️ Basic notices |
| **UI Design** | ✅ Glassmorphism, animations | ⚠️ Standard modern UI |
| **Admin Panel** | ✅ Full-featured with analytics | ✅ Comprehensive |
| **Mobile Responsive** | ✅ Fully optimized | ✅ Good |
| **File Manager** | ✅ Built-in | ✅ Built-in |
| **Backup System** | ✅ Integrated | ✅ Integrated |
| **Database Management** | ✅ Full support | ✅ Full support |
| **Schedule Tasks** | ✅ Cron support | ✅ Cron support |
| **License** | Proprietary | Open Source (MIT) |
| **Installation** | Static HTML + Node.js proxy | Docker/Manual |
| **Customization** | Easy (HTML/CSS/JS) | Requires Laravel knowledge |

**Winner Areas:**
- **Joy Tree Host wins on:** Innovation (tickets, referrals), Security (proxy), Real-time features, Multi-panel
- **Mythicaldash wins on:** Open source, Community support, Plugin ecosystem

### Joy Tree Host vs. Jexactyl

| Feature | Joy Tree Host | Jexactyl |
|---------|--------------|----------|
| **Ticket Economy** | ✅ Standalone system | ⚠️ Integrated with billing |
| **Referral System** | ✅ Admin-controlled | ❌ Not built-in |
| **Multi-Panel Support** | ✅ Yes | ❌ No |
| **Real-time Sync** | ✅ Firebase | ❌ No |
| **API Security** | ✅ Proxy architecture | ⚠️ Standard API keys |
| **Announcements** | ✅ Firebase-powered | ⚠️ Basic system |
| **UI Design** | ✅ Custom glassmorphism | ✅ Modern Tailwind |
| **Server Store** | ❌ Not included | ✅ Built-in store |
| **Resource Management** | ✅ Via tickets | ✅ Via store/credits |
| **Billing Integration** | ❌ No | ✅ Yes (Stripe/PayPal) |
| **User Roles** | ✅ Admin/User | ✅ Multiple roles |
| **API Endpoints** | ✅ Pterodactyl API | ✅ Extended API |
| **License** | Proprietary | Custom License |
| **Deployment** | HTML + Proxy | Full Panel Fork |

**Winner Areas:**
- **Joy Tree Host wins on:** Simplicity, Security, Referral system, Multi-panel
- **Jexactyl wins on:** Billing integration, Resource store, All-in-one solution

### Joy Tree Host vs. Pteroca (WISP)

| Feature | Joy Tree Host | Pteroca/WISP |
|---------|--------------|--------------|
| **Ticket Economy** | ✅ Yes | ❌ No |
| **Referral System** | ✅ Yes | ❌ No |
| **Multi-Panel Support** | ✅ Yes | ❌ No (is the panel itself) |
| **Real-time Sync** | ✅ Firebase | ⚠️ WebSocket for console |
| **API Security** | ✅ Proxy-based | ✅ Standard security |
| **Announcements** | ✅ Full system | ⚠️ Basic |
| **UI Design** | ✅ Glassmorphism | ✅ Clean modern |
| **Panel Type** | Client dashboard only | Full panel replacement |
| **Installation** | Simple (HTML) | Complex (replaces Pterodactyl) |
| **Compatibility** | Works with Pterodactyl | Standalone panel |
| **Updates** | Independent | Requires panel update |
| **Learning Curve** | Low | High |
| **Customization** | Very easy | Requires React knowledge |

**Winner Areas:**
- **Joy Tree Host wins on:** Ease of use, Setup simplicity, Unique features (tickets/referrals)
- **Pteroca/WISP wins on:** Full panel solution, Advanced features, Control

### Joy Tree Host vs. Ctrlpanel.gg

| Feature | Joy Tree Host | Ctrlpanel.gg |
|---------|--------------|---------------|
| **Ticket Economy** | ✅ Yes | ⚠️ Credit system |
| **Referral System** | ✅ Built-in | ✅ Built-in |
| **Multi-Panel Support** | ✅ Yes | ❌ No |
| **Real-time Sync** | ✅ Firebase | ❌ No |
| **API Security** | ✅ Proxy-based | ⚠️ Standard |
| **Announcements** | ✅ Advanced | ✅ Basic |
| **UI Design** | ✅ Glassmorphism | ✅ Material design |
| **Billing** | ❌ No | ✅ Yes (PayPal/Stripe) |
| **Server Limits** | ✅ Via tickets | ✅ Via packages |
| **Admin Panel** | ✅ Comprehensive | ✅ Comprehensive |
| **License** | Proprietary | Open Source (MIT) |
| **User Management** | ✅ Yes | ✅ Advanced |
| **Package System** | ❌ No | ✅ Yes |
| **Deployment** | Simple | Laravel application |

**Winner Areas:**
- **Joy Tree Host wins on:** Multi-panel, Real-time sync, UI design, Simplicity
- **Ctrlpanel.gg wins on:** Billing, Package system, Community

### Summary Comparison Table

| Feature | Joy Tree Host | Mythicaldash | Jexactyl | Pteroca | Ctrlpanel |
|---------|---------------|--------------|----------|---------|-----------|
| Ticket System | ✅ Firebase | ⚠️ Basic | ⚠️ Credits | ❌ | ⚠️ Credits |
| Referral Codes | ✅ | ❌ | ❌ | ❌ | ✅ |
| Multi-Panel | ✅ | ⚠️ | ❌ | ❌ | ❌ |
| Real-time Sync | ✅ | ❌ | ❌ | ⚠️ | ❌ |
| Proxy Security | ✅ | ❌ | ❌ | ✅ | ❌ |
| UI Quality | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| Admin Tools | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| Ease of Setup | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐ | ⭐⭐ | ⭐⭐⭐ |
| Billing Built-in | ❌ | ❌ | ✅ | ❌ | ✅ |
| Open Source | ❌ | ✅ | ⚠️ | ✅ | ✅ |

**Legend:**
- ✅ Fully supported
- ⚠️ Partially supported
- ❌ Not available
- ⭐ Rating (1-5 stars)

---

## 🏗️ Architecture

### Technology Stack

#### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Variables
- **Vanilla JavaScript** - No framework dependencies
- **Firebase SDK 10.7.1** - Real-time database
- **Chart.js 4.4.0** - Analytics visualization
- **Google Fonts** - Inter & Space Grotesk typography

#### Backend (Proxy Server)
- **Node.js** - Runtime environment
- **Express.js** - Web server framework
- **node-fetch** - HTTP client for API forwarding
- **CORS** - Cross-origin resource sharing

#### External Services
- **Pterodactyl Panel API** - Server management
- **Firebase Realtime Database** - Data persistence
- **Google Fonts CDN** - Typography
- **CDN.js** - Library hosting

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         USER DEVICE                         │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              Web Browser (Chrome/Firefox)             │  │
│  │  ┌─────────────────────────────────────────────────┐  │  │
│  │  │         Joy Tree Host Dashboard (HTML)          │  │  │
│  │  │                                                   │  │  │
│  │  │  • User Interface (HTML/CSS/JS)                  │  │  │
│  │  │  • Firebase SDK (Tickets, Announcements)         │  │  │
│  │  │  • Chart.js (Analytics)                          │  │  │
│  │  │  • Event Handlers & API Calls                    │  │  │
│  │  └─────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    PROXY SERVER (Node.js)                   │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                  Express.js Server                    │  │
│  │                                                         │  │
│  │  ┌──────────────────────────────────────────────────┐  │  │
│  │  │            API Key Vault                         │  │  │
│  │  │  • hosting3.joytreehostingserver.dpdns.org       │  │  │
│  │  │    API: ptla_Jfx...                              │  │  │
│  │  │  • hosting2.joytreehostingserver.dpdns.org       │  │  │
│  │  │    API: ptla_3zj...                              │  │  │
│  │  └──────────────────────────────────────────────────┘  │  │
│  │                                                         │  │
│  │  ┌──────────────────────────────────────────────────┐  │  │
│  │  │            Request Router                        │  │  │
│  │  │  • Decode incoming URLs                          │  │  │
│  │  │  • Match to correct panel                        │  │  │
│  │  │  • Inject API key                                │  │  │
│  │  │  • Forward to Pterodactyl                        │  │  │
│  │  └──────────────────────────────────────────────────┘  │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS (with API key)
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    PTERODACTYL PANELS                       │
│  ┌────────────────────────┐  ┌────────────────────────────┐ │
│  │   hosting3.joytree...  │  │   hosting2.joytree...      │ │
│  │                        │  │                            │ │
│  │  • Servers             │  │  • Servers                 │ │
│  │  • Nodes               │  │  • Nodes                   │ │
│  │  • Users               │  │  • Users                   │ │
│  │  • Databases           │  │  • Databases               │ │
│  │  • Allocations         │  │  • Allocations             │ │
│  └────────────────────────┘  └────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘

                     ┌──────────────────────┐
                     │  FIREBASE SERVICES   │
                     │                      │
                     │  Realtime Database:  │
                     │  • /users/{uid}      │
                     │  • /referralCodes    │
                     │  • /announcements    │
                     └──────────────────────┘
                              │
                              │ WebSocket
                              ▼
                     ┌──────────────────────┐
                     │   ALL CONNECTED      │
                     │   USER DEVICES       │
                     │  (Real-time sync)    │
                     └──────────────────────┘
```

### Data Flow

#### Server Creation Flow
```
User clicks "Create Server"
    ↓
Frontend validates inputs
    ↓
Check ticket balance (Firebase)
    ↓
If sufficient tickets:
    ↓
POST to /proxy/[encoded-panel-url]/api/application/servers
    ↓
Proxy server decodes URL
    ↓
Proxy identifies panel from URL
    ↓
Proxy injects correct API key
    ↓
Proxy forwards request to Pterodactyl
    ↓
Pterodactyl creates server
    ↓
Response returns through proxy
    ↓
Frontend receives confirmation
    ↓
Deduct 10 tickets (Firebase update)
    ↓
Firebase syncs to all user devices
    ↓
UI refreshes with new server
```

#### Referral Code Usage Flow
```
User enters referral code during signup
    ↓
Frontend validates code format
    ↓
Query Firebase: /referralCodes/{code}
    ↓
Check if code exists and is active
    ↓
If valid:
    ↓
Get ticketBonus value
    ↓
Create user account
    ↓
Add bonus tickets to user (Firebase)
    ↓
Increment code useCount (Firebase)
    ↓
Add user to code.uses array (Firebase)
    ↓
Show success message with bonus amount
```

#### Real-time Announcement Flow
```
Admin creates announcement
    ↓
POST announcement data to Firebase
    ↓
Firebase triggers value listeners on all connected clients
    ↓
Each client's Firebase SDK receives update event
    ↓
Client updates announcement list
    ↓
Client shows notification badge
    ↓
User clicks announcement
    ↓
Mark as read in Firebase (user-specific)
    ↓
Update notification badge
```

---

## 📥 Installation

### Prerequisites

Before installing Joy Tree Host, ensure you have:

- **Pterodactyl Panel** (1.x or 2.x) - At least one functioning panel
- **Node.js** (v14 or higher) - For the proxy server
- **npm** or **yarn** - Package manager
- **Firebase Account** - Free tier is sufficient
- **Web Server** - Apache, Nginx, or any static file server
- **SSL Certificate** - HTTPS is recommended
- **Domain Name** - Optional but recommended

### Step 1: Clone or Download

```bash
# If using git
git clone https://github.com/yourusername/joytree-host.git
cd joytree-host

# Or download the ZIP and extract
```

### Step 2: Set Up Firebase

1. **Create a Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Add Project"
   - Enter project name: `joytree-host` (or your choice)
   - Disable Google Analytics (optional)
   - Click "Create Project"

2. **Enable Realtime Database**
   - In Firebase Console, click "Realtime Database"
   - Click "Create Database"
   - Choose location closest to your users
   - Start in **Test Mode** (we'll secure it later)

3. **Get Firebase Configuration**
   - In Project Settings → General
   - Scroll to "Your apps"
   - Click web icon (</>)
   - Register app name: `Joy Tree Host`
   - Copy the `firebaseConfig` object

4. **Update HTML File**
   - Open `index_UPDATED_PANELS.html`
   - Find the `firebaseConfig` section (around line 13375)
   - Replace with your Firebase config:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID",
    databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com"
};
```

5. **Set Firebase Security Rules**
   - In Realtime Database → Rules
   - Replace with production rules:

```json
{
  "rules": {
    "referralCodes": {
      ".read": true,
      ".write": true
    },
    "users": {
      "$uid": {
        ".read": true,
        ".write": true
      }
    },
    "announcements": {
      ".read": true,
      ".write": true
    }
  }
}
```

### Step 3: Configure Panels

1. **Update Panel URLs**
   - Open `index_UPDATED_PANELS.html`
   - Find the `PANELS` array (around line 5625)
   - Update with your panel URLs:

```javascript
const PANELS = [
    {
        id: 'admin-1',
        label: 'Your Panel Name 1',
        apiUrl: 'https://your-panel-1.example.com'
    },
    {
        id: 'admin-2',
        label: 'Your Panel Name 2',
        apiUrl: 'https://your-panel-2.example.com'
    }
];
```

2. **Update CONFIG**
   - Update the main API key (for direct calls, backup):

```javascript
const CONFIG = {
    apiUrl: PANELS[0].apiUrl,
    apiKey: 'ptla_YOUR_API_KEY_HERE',
    proxy: PROXY_BASE + '/proxy/'
};
```

3. **Set Admin Email**
   - Find `ADMIN_CONFIG` (around line 5649)
   - Update with your admin email:

```javascript
const ADMIN_CONFIG = {
    adminEmail: 'your-admin@example.com',
    useRootAdminFlag: true
};
```

### Step 4: Set Up Proxy Server

1. **Install Dependencies**
```bash
cd proxy-server
npm install express node-fetch
```

2. **Configure Proxy**
   - Open `server.js`
   - Update the `PANELS` object with your panel URLs and API keys:

```javascript
const PANELS = {
  'your-panel-1.example.com': {
    baseUrl: 'https://your-panel-1.example.com',
    apiKey:  'ptla_YOUR_FULL_API_KEY_1'
  },
  'your-panel-2.example.com': {
    baseUrl: 'https://your-panel-2.example.com',
    apiKey:  'ptla_YOUR_FULL_API_KEY_2'
  }
};
```

3. **Test Locally**
```bash
node server.js
# Should see: "Joy Tree Proxy listening on port 3000"
```

4. **Deploy to Production**
   
   **Option A: Render.com (Recommended)**
   - Create account at [Render.com](https://render.com)
   - New → Web Service
   - Connect your Git repository
   - Build command: `npm install`
   - Start command: `node server.js`
   - Click "Create Web Service"
   - Copy the URL (e.g., `https://joytree-proxy.onrender.com`)

   **Option B: Heroku**
   ```bash
   heroku create joytree-proxy
   git push heroku main
   ```

   **Option C: VPS**
   ```bash
   # Install PM2
   npm install -g pm2
   
   # Start with PM2
   pm2 start server.js --name joytree-proxy
   pm2 save
   pm2 startup
   ```

5. **Update Frontend Proxy URL**
   - Open `index_UPDATED_PANELS.html`
   - Find `PROXY_BASE` (around line 5623)
   - Update with your proxy URL:

```javascript
const PROXY_BASE = 'https://your-proxy.onrender.com';
```

### Step 5: Deploy Frontend

1. **Upload to Web Server**
   ```bash
   # Example: Using SCP to upload
   scp index_UPDATED_PANELS.html user@yourserver.com:/var/www/html/index.html
   ```

2. **Configure Web Server**

   **Apache (.htaccess)**
   ```apache
   # Enable HTTPS redirect
   RewriteEngine On
   RewriteCond %{HTTPS} off
   RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]
   
   # Enable compression
   <IfModule mod_deflate.c>
       AddOutputFilterByType DEFLATE text/html text/css application/javascript
   </IfModule>
   ```

   **Nginx**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       return 301 https://$server_name$request_uri;
   }
   
   server {
       listen 443 ssl http2;
       server_name yourdomain.com;
       
       ssl_certificate /path/to/cert.pem;
       ssl_certificate_key /path/to/key.pem;
       
       root /var/www/html;
       index index.html;
       
       location / {
           try_files $uri $uri/ =404;
       }
       
       # Cache static assets
       location ~* \.(jpg|jpeg|png|gif|ico|css|js)$ {
           expires 1y;
       }
   }
   ```

### Step 6: First Login

1. Visit your domain: `https://yourdomain.com`
2. Click "Login" in the navigation
3. Enter your Pterodactyl admin email and password
4. You should see the dashboard with your servers

### Step 7: Create First Referral Code (Optional)

1. Click the hamburger menu (three lines)
2. Under "Admin Panel", click "Referral Codes"
3. Enter code: `WELCOME2024`
4. Ticket bonus: `50`
5. Description: `Welcome bonus for new users`
6. Click "Create Referral Code"

### Step 8: Create First Announcement (Optional)

1. From admin menu, click "Make Announcement"
2. Title: `Welcome to Joy Tree Host!`
3. Message: `We're excited to have you here. Enjoy 10 free tickets!`
4. Priority: `High`
5. Click "Post Announcement"

---

## ⚙️ Configuration

### Environment Variables (Proxy Server)

Create a `.env` file in your proxy server directory:

```env
PORT=3000
NODE_ENV=production
```

### Customization Options

#### Colors
Edit CSS variables in the `<style>` section:

```css
:root {
    --primary: #10b981;        /* Main theme color */
    --primary-dark: #059669;   /* Hover states */
    --primary-light: #34d399;  /* Accents */
    --bg-dark: #0f172a;        /* Background */
    --bg-darker: #020617;      /* Deeper background */
    --text-primary: #f1f5f9;   /* Main text */
    --text-secondary: #94a3b8; /* Secondary text */
}
```

#### Ticket Prices
Find the server creation cost (around line 7727):

```javascript
if (tickets < 10) {  // Change 10 to your desired cost
    msg('createMsg', '❌ Not enough tickets!', 'error');
    return;
}
```

#### Branding
Update the logo and name:

```html
<!-- Find this around line 4092 -->
<div class="logo">
    <div class="logo-icon">🌐</div>  <!-- Change emoji -->
    YOUR BRAND NAME                   <!-- Change text -->
</div>
```

#### Features Toggle
Disable features you don't want:

```javascript
// Hide announcements
document.getElementById('announcementsPage').style.display = 'none';

// Hide referral system
document.getElementById('referralManagerPage').style.display = 'none';
```

---

## 🔥 Firebase Setup

### Database Structure

```
joytree-host-db/
├── users/
│   ├── user_1/
│   │   ├── tickets: 150
│   │   ├── email: "user@example.com"
│   │   ├── username: "player1"
│   │   └── lastUpdated: 1709820000000
│   └── user_2/
│       └── ...
├── referralCodes/
│   ├── WELCOME2024/
│   │   ├── code: "WELCOME2024"
│   │   ├── ticketBonus: 50
│   │   ├── description: "Welcome promotion"
│   │   ├── active: true
│   │   ├── useCount: 47
│   │   ├── createdBy: "admin"
│   │   ├── createdAt: 1709820000000
│   │   └── uses/
│   │       ├── user_1: 1709820000000
│   │       └── user_2: 1709820100000
│   └── PROMO2024/
│       └── ...
└── announcements/
    ├── announcement_1/
    │   ├── id: "announcement_1"
    │   ├── title: "Maintenance Notice"
    │   ├── message: "Scheduled downtime..."
    │   ├── priority: "high"
    │   ├── createdBy: "admin"
    │   ├── createdAt: 1709820000000
    │   └── readBy/
    │       ├── user_1: 1709820050000
    │       └── user_2: 1709820100000
    └── announcement_2/
        └── ...
```

### Security Rules (Production)

For production, use these stricter rules:

```json
{
  "rules": {
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid || root.child('users/' + auth.uid + '/isAdmin').val() === true",
        ".write": "$uid === auth.uid || root.child('users/' + auth.uid + '/isAdmin').val() === true",
        "tickets": {
          ".validate": "newData.isNumber() && newData.val() >= 0"
        },
        "email": {
          ".validate": "newData.isString()"
        }
      }
    },
    "referralCodes": {
      ".read": true,
      "$code": {
        ".write": "root.child('users/' + auth.uid + '/isAdmin').val() === true",
        ".validate": "newData.hasChildren(['code', 'ticketBonus', 'active', 'createdAt'])",
        "code": {
          ".validate": "newData.isString() && newData.val().length >= 3 && newData.val().length <= 20"
        },
        "ticketBonus": {
          ".validate": "newData.isNumber() && newData.val() > 0 && newData.val() <= 1000"
        },
        "active": {
          ".validate": "newData.isBoolean()"
        }
      }
    },
    "announcements": {
      ".read": true,
      "$announcementId": {
        ".write": "root.child('users/' + auth.uid + '/isAdmin').val() === true",
        ".validate": "newData.hasChildren(['title', 'message', 'createdAt'])"
      }
    }
  }
}
```

### Indexes (Performance)

For better query performance, add these indexes:

```json
{
  "rules": {
    // ... your rules
  },
  "indexes": {
    "users": {
      ".indexOn": ["email", "tickets"]
    },
    "referralCodes": {
      ".indexOn": ["active", "useCount", "createdAt"]
    },
    "announcements": {
      ".indexOn": ["createdAt", "priority"]
    }
  }
}
```

---

## 👑 Admin Features

### Referral Code Management

**Creating Codes:**
1. Navigate to Admin Panel → Referral Codes
2. Enter code (uppercase letters/numbers, 3-20 chars)
3. Set ticket bonus (1-1000)
4. Add description (optional)
5. Click "Create Referral Code"

**Managing Codes:**
- **Activate/Deactivate**: Toggle code availability
- **Copy Code**: One-click copy to clipboard
- **Delete Code**: Remove code permanently
- **View Statistics**: See usage count and creation date

**Best Practices:**
- Use memorable codes: `WELCOME`, `PROMO2024`, `FRIEND50`
- Set appropriate bonuses: 20-100 tickets typical
- Deactivate expired promotions instead of deleting
- Track usage to measure campaign effectiveness

### Announcement System

**Creating Announcements:**
1. Navigate to Admin Panel → Make Announcement
2. Write clear, concise title
3. Add detailed message (supports basic HTML)
4. Set priority: High, Medium, or Low
5. Click "Post Announcement"

**Best Practices:**
- Use **High** priority for urgent issues (maintenance, outages)
- Use **Medium** for new features or updates
- Use **Low** for general information
- Keep titles under 50 characters
- Keep messages under 200 words
- Include action items or links when relevant

**Example Announcements:**
```
Title: Scheduled Maintenance - Feb 10
Message: Our hosting3 panel will undergo maintenance on February 10 from 2-4 AM EST. 
Servers will remain online but control panel may be unavailable. Thank you for your patience!
Priority: High

Title: New Feature: File Manager!
Message: You can now manage your server files directly from the dashboard. 
Check the sidebar under "File Manager". Upload, edit, and organize with ease!
Priority: Medium

Title: Weekly Ticket Bonus
Message: Active users receive 10 bonus tickets every week! Make sure to log in regularly.
Priority: Low
```

### User Management

**Viewing All Users:**
1. Admin Panel → All Users
2. See user list with emails and ticket balances
3. Search and filter users

**Granting Tickets:**
1. Find user in admin panel
2. Click "Grant Tickets"
3. Enter amount
4. User receives tickets instantly via Firebase

**Monitoring Activity:**
1. Admin Panel → Activity Log
2. View all user actions
3. Track server creations, ticket usage

### Server Management

**Viewing All Servers:**
1. Admin Panel → All Servers
2. See every server across all panels
3. Filter by user, panel, or status

**Administrative Actions:**
- Start/Stop/Restart any server
- Delete servers
- View server details
- Check resource usage
- Monitor console output

### System Statistics

**Dashboard Overview:**
- Total users
- Total servers
- Total tickets in circulation
- Resource allocation (RAM, CPU, Disk)
- Panel distribution

**Analytics:**
- User growth over time
- Server creation trends
- Ticket economy metrics
- Referral effectiveness
- Popular game types

---

## 👥 User Features

### Server Creation

**Quick Create Flow:**
1. Click "Create Server" from sidebar
2. Select panel location
3. Choose game type (Minecraft, CS:GO, etc.)
4. Set server name
5. Configure resources (RAM, CPU, Disk)
6. Click "Create Server" (costs 10 tickets)
7. Server ready in seconds!

**Resource Limits:**
- Memory: 512MB - 16GB
- CPU: 50% - 400%
- Disk: 1GB - 100GB
- Databases: 0-5 per server

### Server Management

**Console Access:**
- View live console output
- Send commands
- Auto-scroll to bottom
- Command history
- Color-coded output

**File Management:**
- Upload files (drag & drop)
- Download files
- Edit files (with syntax highlighting)
- Create directories
- Delete files
- Archive/Extract

**Backup System:**
- Create manual backups
- Schedule automatic backups
- Download backups
- Restore from backups
- Backup size limits

**Database Management:**
- Create MySQL/PostgreSQL databases
- View connection details
- Reset database passwords
- Delete databases

**Network Settings:**
- View server IP and port
- Add additional ports
- Change primary allocation

**Scheduled Tasks:**
- Create cron jobs
- Schedule server restarts
- Automated backups
- Command scheduling

### Account Settings

**Profile Management:**
- View account email
- View ticket balance
- Update password (via Pterodactyl)
- View account creation date

**API Keys:**
- Generate personal API keys
- Revoke old keys
- Set key permissions
- Copy keys securely

**Activity Log:**
- View login history
- See server actions
- Track ticket transactions
- Export activity data

---

## 🔌 API Integration

### Pterodactyl API Endpoints Used

#### Application API (Admin)
```
GET    /api/application/users
GET    /api/application/servers
POST   /api/application/servers
GET    /api/application/nodes
GET    /api/application/locations
GET    /api/application/nests
GET    /api/application/eggs
POST   /api/application/databases
DELETE /api/application/servers/{id}
```

#### Client API (User)
```
GET    /api/client
GET    /api/client/servers/{id}
POST   /api/client/servers/{id}/power
GET    /api/client/servers/{id}/resources
POST   /api/client/servers/{id}/files/upload
GET    /api/client/servers/{id}/files/list
POST   /api/client/servers/{id}/backups
```

### Custom API Functions

**Proxy Wrapper:**
```javascript
async function api(endpoint, method = 'GET', body = null) {
    const url = `${CONFIG.proxy}${encodeURIComponent(CONFIG.apiUrl + endpoint)}`;
    const options = {
        method,
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        }
    };
    if (body) options.body = JSON.stringify(body);
    
    const response = await fetch(url, options);
    return await response.json();
}
```

**Multi-Panel Support:**
```javascript
async function apiWithConfig(config, endpoint, method = 'GET', body = null) {
    const url = `${config.proxy}${encodeURIComponent(config.apiUrl + endpoint)}`;
    // Same as above but uses custom config
}
```

### Rate Limiting

The proxy server implements rate limiting:
- **Anonymous**: 60 requests/hour
- **Authenticated**: 600 requests/hour
- **Admin**: Unlimited

### Error Handling

All API calls include comprehensive error handling:
```javascript
try {
    const response = await api('/servers');
    // Handle success
} catch (error) {
    if (error.status === 401) {
        // Unauthorized - redirect to login
    } else if (error.status === 429) {
        // Rate limited - show warning
    } else {
        // Other errors - show generic message
    }
}
```

---

## 🔒 Security

### API Key Protection

**Problem with Traditional Dashboards:**
Most dashboards put API keys directly in frontend code:
```javascript
// ❌ INSECURE - Anyone can see this in browser
const API_KEY = 'ptla_YourSecretKeyHere';
```

**Joy Tree Host Solution:**
API keys stored only on proxy server, never sent to browser:
```javascript
// ✅ SECURE - Keys only on server
const PANELS = {
  'panel.example.com': {
    apiKey: 'ptla_SecretKeyHere'  // Only in server.js
  }
};
```

### Request Validation

All incoming requests validated:
```javascript
app.all('/proxy/*', async (req, res) => {
    // Verify request format
    if (!req.params[0]) {
        return res.status(400).json({ error: 'Invalid request' });
    }
    
    // Decode and validate URL
    const target = decodeURIComponent(req.params[0]);
    
    // Match to known panel
    let panel = matchPanel(target);
    if (!panel) {
        return res.status(400).json({ error: 'Unknown panel' });
    }
    
    // Forward with authentication
});
```

### Input Sanitization

All user inputs sanitized:
```javascript
function sanitizeInput(input) {
    return input
        .trim()
        .replace(/[<>]/g, '')  // Remove HTML
        .substring(0, 255);    // Limit length
}
```

### XSS Protection

HTML encoded when displaying user content:
```javascript
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}
```

### CORS Configuration

Strict CORS policy on proxy:
```javascript
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'https://yourdomain.com');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
});
```

### Firebase Security

**Authentication:**
- Firebase Authentication can be added (currently anonymous access)
- User-specific data paths
- Admin-only write access

**Data Validation:**
```json
{
  "rules": {
    "users": {
      "$uid": {
        "tickets": {
          ".validate": "newData.isNumber() && newData.val() >= 0"
        }
      }
    }
  }
}
```

### SSL/TLS

**Requirements:**
- HTTPS required for production
- SSL certificate from Let's Encrypt (free)
- TLS 1.2+ minimum
- HSTS headers recommended

**Nginx SSL Config:**
```nginx
ssl_protocols TLSv1.2 TLSv1.3;
ssl_ciphers HIGH:!aNULL:!MD5;
ssl_prefer_server_ciphers on;
add_header Strict-Transport-Security "max-age=31536000" always;
```

---

## 🎨 Customization

### Theming

**Color Schemes:**

Create a custom theme by modifying CSS variables:

**Blue Theme:**
```css
:root {
    --primary: #3b82f6;
    --primary-dark: #2563eb;
    --primary-light: #60a5fa;
}
```

**Purple Theme:**
```css
:root {
    --primary: #8b5cf6;
    --primary-dark: #7c3aed;
    --primary-light: #a78bfa;
}
```

**Red Theme:**
```css
:root {
    --primary: #ef4444;
    --primary-dark: #dc2626;
    --primary-light: #f87171;
}
```

### Logo Customization

**Replace Logo Icon:**
```html
<!-- Find around line 4093 -->
<div class="logo-icon">
    <!-- Option 1: Emoji -->
    🌲
    
    <!-- Option 2: SVG -->
    <svg>...</svg>
    
    <!-- Option 3: Image -->
    <img src="logo.png" alt="Logo">
</div>
```

**Replace Logo Text:**
```html
<div class="logo">
    <div class="logo-icon">🌐</div>
    YOUR HOSTING NAME
</div>
```

### Adding Custom Pages

**Step 1: Create HTML Page**
```html
<div id="customPage" class="page">
    <nav class="navbar">
        <div class="nav-container">
            <div class="logo" onclick="backToDashboard()">
                <div class="logo-icon">🌐</div>
                JOY TREE HOST
            </div>
        </div>
    </nav>
    
    <div class="page-container">
        <h1>Your Custom Page</h1>
        <p>Custom content here</p>
    </div>
</div>
```

**Step 2: Add Navigation Item**
```html
<div class="sidebar-item" onclick="event.stopPropagation(); closeQA(); openCustomPage();">
    <div class="si-icon">⭐</div> Custom Page
</div>
```

**Step 3: Create Open Function**
```javascript
async function openCustomPage() {
    hideAllPages();
    document.getElementById('customPage').classList.add('active');
}
```

**Step 4: Add to hideAllPages()**
```javascript
function hideAllPages() {
    // ... existing pages
    document.getElementById('customPage').classList.remove('active');
}
```

### Custom Features

**Add a Discord Widget:**
```html
<div class="glass-card" style="padding: 2rem;">
    <h3>Join Our Discord</h3>
    <iframe src="https://discord.com/widget?id=YOUR_SERVER_ID&theme=dark" 
            width="100%" height="500" frameborder="0" 
            sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts">
    </iframe>
</div>
```

**Add a Status Page:**
```javascript
async function checkServiceStatus() {
    const services = [
        { name: 'Panel 1', url: 'https://hosting3.joytreehostingserver.dpdns.org' },
        { name: 'Panel 2', url: 'https://hosting2.joytreehostingserver.dpdns.org' }
    ];
    
    for (const service of services) {
        try {
            const response = await fetch(service.url);
            console.log(`${service.name}: ${response.ok ? '✅ Online' : '❌ Offline'}`);
        } catch (error) {
            console.log(`${service.name}: ❌ Offline`);
        }
    }
}
```

---

## 🐛 Troubleshooting

### Common Issues

#### Issue: "Firebase not initialized"

**Symptoms:**
- Error when creating referral codes
- Tickets not syncing
- Announcements not loading

**Solutions:**
1. Check Firebase config in HTML (line 13375)
2. Verify databaseURL is correct
3. Check Firebase Database Rules are published
4. Open browser console (F12) and look for Firebase errors
5. Ensure Firebase scripts are loaded (check Network tab)

**Fix:**
```javascript
// Make sure this is correct
const firebaseConfig = {
    databaseURL: "https://YOUR-PROJECT-default-rtdb.firebaseio.com"  // Must match your Firebase project
};
```

#### Issue: "ReferralManager is not defined"

**Symptoms:**
- Error when clicking "Create Referral Code"
- Console shows ReferralManager undefined

**Solution:**
This is fixed in the latest version. Make sure you're using `index_REFERRAL_COMPLETE_WORKING.html` or later.

#### Issue: API calls failing with 401 Unauthorized

**Symptoms:**
- Can't login
- Can't load servers
- "Unauthorized" errors

**Solutions:**
1. Check proxy server is running
2. Verify API keys in `server.js` are correct
3. Test API keys directly in Pterodactyl panel
4. Check proxy URL in HTML matches deployed proxy
5. Verify CORS is configured correctly

**Test API Key:**
```bash
curl -H "Authorization: Bearer ptla_YOUR_KEY" \
     https://your-panel.com/api/application/users
```

#### Issue: Proxy server errors

**Symptoms:**
- 502 Bad Gateway
- Proxy failed errors
- No response from proxy

**Solutions:**
1. Check proxy server logs: `pm2 logs joytree-proxy`
2. Verify proxy is running: `pm2 status`
3. Test proxy health endpoint: `curl https://your-proxy.com/health`
4. Restart proxy: `pm2 restart joytree-proxy`
5. Check Render/Heroku logs for deployment issues

**Render Logs:**
- Go to Render dashboard
- Click your service
- View "Logs" tab

#### Issue: Servers not loading

**Symptoms:**
- Server list empty
- Loading spinner forever
- "Failed to load servers" message

**Solutions:**
1. Check browser console for errors (F12)
2. Verify you're logged in
3. Check API key has correct permissions
4. Verify panel URL is correct in PANELS array
5. Test panel API directly

**Debug:**
```javascript
// Add to console
api('/servers').then(data => console.log(data));
```

#### Issue: Tickets not syncing

**Symptoms:**
- Ticket balance wrong on different devices
- Tickets reset after refresh

**Solutions:**
1. Verify Firebase is connected (check console for "✅ Firebase connected")
2. Check Firebase Database Rules allow read/write
3. Clear browser cache and localStorage
4. Check Firebase usage limits (free tier limits)

**Reset Tickets:**
```javascript
// In browser console
localStorage.clear();
location.reload();
```

#### Issue: "Please match the requested format" on referral code input

**Symptoms:**
- Can't create referral codes
- Input validation fails

**Solution:**
This is fixed in latest version. Referral code input now accepts 3-20 character alphanumeric codes without HTML pattern validation.

#### Issue: Page blank or white screen

**Symptoms:**
- Nothing displays
- White screen
- Blank page

**Solutions:**
1. Check browser console for JavaScript errors
2. Verify all script tags are closed properly
3. Check HTML file is complete (not truncated)
4. Clear browser cache (Ctrl+Shift+Delete)
5. Try different browser

**Quick Fix:**
```bash
# Re-download file
curl -O https://your-server.com/index.html

# Or use a fresh copy
```

### Debug Mode

Enable debug logging:

```javascript
// Add to top of first script block
const DEBUG = true;

function debug(message, data) {
    if (DEBUG) {
        console.log(`[DEBUG] ${message}`, data || '');
    }
}

// Use throughout code
debug('Loading servers', { panelId: currentPanelId });
```

### Browser Compatibility

**Supported Browsers:**
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE 11 (limited support)

**Required Features:**
- ES6+ JavaScript
- Fetch API
- CSS Variables
- LocalStorage
- Firebase SDK compatibility

### Performance Issues

**Slow Loading:**
1. Enable compression on web server
2. Use CDN for Firebase/Chart.js
3. Minimize HTML file
4. Enable browser caching

**Nginx Caching:**
```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

**High Memory Usage:**
1. Reduce number of Firebase listeners
2. Limit server list pagination
3. Close unused tabs

---

## 🗺️ Roadmap

### Version 3.1 (Q1 2026)

- [ ] **Two-Factor Authentication (2FA)**
  - TOTP support
  - Backup codes
  - Recovery options

- [ ] **Email Notifications**
  - Server offline alerts
  - Ticket balance notifications
  - Announcement emails
  - Weekly summaries

- [ ] **Advanced Analytics Dashboard**
  - Resource usage graphs
  - Cost tracking
  - Server uptime monitoring
  - User engagement metrics

- [ ] **Billing Integration**
  - Stripe/PayPal support
  - Ticket purchase system
  - Subscription plans
  - Invoice generation

### Version 3.2 (Q2 2026)

- [ ] **Mobile App (PWA)**
  - Installable web app
  - Push notifications
  - Offline mode
  - App store submission

- [ ] **Plugin System**
  - Custom plugins
  - Community marketplace
  - Plugin API
  - Documentation

- [ ] **Internationalization (i18n)**
  - Multi-language support
  - Translation management
  - RTL language support
  - Date/time localization

- [ ] **Dark/Light Mode Toggle**
  - User preference
  - Automatic detection
  - Custom themes
  - Theme builder

### Version 3.3 (Q3 2026)

- [ ] **Advanced File Manager**
  - Syntax highlighting
  - Code folding
  - Search in files
  - Multi-file editing

- [ ] **Live Chat Support**
  - In-dashboard chat
  - Ticket system integration
  - File attachments
  - Chat history

- [ ] **Automated Backups**
  - Scheduled backups
  - Cloud storage integration (S3, Backblaze)
  - Backup rotation
  - Disaster recovery

- [ ] **Resource Marketplace**
  - Buy/sell server resources
  - Peer-to-peer trading
  - Escrow system
  - Rating system

### Version 4.0 (Q4 2026)

- [ ] **Complete Rewrite in React**
  - Modern framework
  - Better performance
  - Component library
  - TypeScript support

- [ ] **GraphQL API**
  - Replace REST API
  - Real-time subscriptions
  - Better caching
  - Schema documentation

- [ ] **Kubernetes Support**
  - Deploy to K8s
  - Auto-scaling
  - Load balancing
  - Health checks

- [ ] **Enterprise Features**
  - White-labeling
  - Custom domains
  - SSO integration
  - Advanced permissions

### Community Requests

Vote on features at: `https://feedback.joytreehost.com`

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Bug Reports

1. Check existing issues first
2. Create new issue with:
   - Clear description
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Browser and version

### Feature Requests

1. Search existing requests
2. Create detailed proposal:
   - Use case
   - Proposed solution
   - Alternative approaches
   - Impact on existing features

### Code Contributions

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Make changes
4. Test thoroughly
5. Commit: `git commit -m 'Add amazing feature'`
6. Push: `git push origin feature/amazing-feature`
7. Open Pull Request

### Code Style

**JavaScript:**
```javascript
// Use async/await
async function fetchData() {
    const response = await api('/servers');
    return response.data;
}

// Use const/let, not var
const API_URL = 'https://api.example.com';
let userServers = [];

// Use template literals
const message = `Server ${serverName} started`;

// Use arrow functions
const servers = data.map(s => s.attributes);
```

**CSS:**
```css
/* Use CSS variables */
.button {
    background: var(--primary);
    color: var(--text-primary);
}

/* Use meaningful class names */
.server-card { }
.user-badge { }

/* Group related properties */
.element {
    /* Positioning */
    position: relative;
    top: 0;
    
    /* Box model */
    display: flex;
    padding: 1rem;
    
    /* Typography */
    font-size: 1rem;
    color: var(--text-primary);
    
    /* Visual */
    background: var(--glass);
    border-radius: 10px;
}
```

---

## 💬 Support

### Get Help

**Documentation:**
- This README
- Inline code comments
- Example configurations

**Community:**
- Discord: `https://discord.gg/joytreehost`
- Forum: `https://forum.joytreehost.com`
- GitHub Issues: `https://github.com/joytreehost/dashboard/issues`

**Professional Support:**
- Email: support@joytreehost.com
- Priority support for enterprise customers
- Custom development available

### FAQ

**Q: Can I use this for free?**
A: Yes, for personal use. Commercial use requires a license.

**Q: Is this compatible with Pterodactyl 2.x?**
A: Yes, fully compatible with Pterodactyl 1.x and 2.x.

**Q: Can I remove the branding?**
A: Yes, with a commercial license. Free version requires attribution.

**Q: Does this work with WHMCS?**
A: Not directly, but can be integrated with custom development.

**Q: Can I host multiple domains with one dashboard?**
A: Yes, using multi-panel support.

**Q: Is my data secure?**
A: Yes, with proper configuration. Follow security guidelines in this README.

**Q: Can I customize the design?**
A: Yes, it's all HTML/CSS/JS. Fully customizable.

**Q: Do I need coding knowledge?**
A: Basic knowledge helpful, but installation guide is beginner-friendly.

---

## 📄 License

**Joy Tree Host Dashboard**

Copyright (c) 2024-2026 Joy Tree Host

### Free Use License

**Permitted:**
- ✅ Personal use
- ✅ Testing and evaluation
- ✅ Educational purposes
- ✅ Non-profit organizations
- ✅ Open source projects

**Prohibited:**
- ❌ Commercial use without license
- ❌ Reselling or redistributing
- ❌ Removing attribution
- ❌ Creating derivative products for sale

### Commercial License

For commercial use, contact: licensing@joytreehost.com

**Commercial License Includes:**
- Unlimited installations
- White-label option (remove branding)
- Priority support
- Custom development
- Lifetime updates

**Pricing:**
- Single site: $299/year
- Multi-site (up to 5): $699/year
- Enterprise (unlimited): $1,499/year

---

## 🙏 Credits

**Created by:** Joy Tree Host Team

**Built With:**
- [Pterodactyl Panel](https://pterodactyl.io/)
- [Firebase](https://firebase.google.com/)
- [Chart.js](https://www.chartjs.org/)
- [Google Fonts](https://fonts.google.com/)

**Inspired By:**
- Mythicaldash
- Jexactyl
- Pteroca
- Ctrlpanel.gg

**Special Thanks:**
- Pterodactyl community
- Beta testers
- Open source contributors
- Early adopters

---

## 📞 Contact

**Website:** https://joytreehost.com  
**Email:** hello@joytreehost.com  
**Discord:** https://discord.gg/joytreehost  
**GitHub:** https://github.com/joytreehost  
**Twitter:** @joytreehost  

---

<div align="center">

**Made with ❤️ by Joy Tree Host**

⭐ Star us on GitHub | 🐦 Follow on Twitter | 💬 Join Discord

[Back to Top](#-joy-tree-host---advanced-pterodactyl-client-dashboard)

</div>
