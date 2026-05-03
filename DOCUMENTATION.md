# Retro Vault - Project Documentation

---

## 1. Project Overview

**Project Name:** Retro Vault  
**Type:** University Project  
**Purpose:** A retro game library website showcasing classic browser-based games with a nostalgic 80s/90s arcade aesthetic.

**Description:**  
Retro Vault is a single-page web application that allows users to browse and play a curated collection of classic retro games directly in their browser. The website features a distinctive retro gaming aesthetic with CRT scanline effects, pixelated fonts, and a dark theme reminiscent of old arcade machines and early gaming consoles.

---

## 2. Tech Stack

### Core Technologies
| Technology | Purpose |
|------------|---------|
| **HTML5** | Page structure and semantic markup |
| **CSS3** | Styling, animations, and responsive design |
| **JavaScript (ES6+)** | Game logic, user interactions, and DOM manipulation |
| **localStorage** | Client-side session persistence |
| **JSON** | User data storage |

### External Resources
| Resource | Usage |
|----------|-------|
| **Google Fonts** | "Press Start 2P" (retro gaming font) and "VT323" (terminal-style font) |
| **SoundHelix** | Background music (SoundHelix-Song-1.mp3) |
| **CrazyGames** | External iframe source for Sonic game |

### Browser APIs
- Canvas API (for retro grid background animation)
- localStorage API (for user session management)
- Fetch API (for loading user data)
- Audio API (for background music)

---

## 3. Project Folder Structure

```
retro-vault/
│
├── index.html                  # Main landing page with game library
├── login.html                  # User login page
├── register.html             # User registration page
├── styles.css                # Main stylesheet with all UI styling
├── script.js                 # Main JavaScript for game library functionality
├── login.js                  # Login form handling and authentication
├── retro-grid.js             # Canvas-based animated grid background
├── users.json                # User credentials storage (username/password)
│
├── games/                    # Game files directory
│   ├── FullScreenMario-master/     # Super Mario clone (Platformer)
│   ├── Tetris-master/              # Tetris puzzle game
│   ├── minesweeper-js-main/        # Minesweeper (Puzzle)
│   ├── pacman-master/              # Pac-Man clone (Action)
│   ├── tic-tac-toe-js-master/    # Tic Tac Toe (Puzzle)
│   └── web-doom-master/            # DOOM port (Shooter)
│
└── images/                   # Image assets directory
    ├── pacman.jpg                  # Pac-Man thumbnail
    ├── mario1.jpg                  # Mario thumbnail
    ├── minesweaper.jpg             # Minesweeper thumbnail
    ├── tertis.jpg                  # Tetris thumbnail
    ├── bomberman.jpg               # Bomberman thumbnail
    ├── sonic.jpg                   # Sonic thumbnail
    ├── tic tac toe.jpg             # Tic Tac Toe thumbnail
    ├── DOOM (1993).jpg             # DOOM thumbnail
    ├── PlayStation wallpaper.jpg   # Login/register background
    ├── Retro Gaming _ SNES.jpg     # Landing page hero image
    ├── wallpaper.jpg               # Games section background
    └── games diplay background.jpg # Modal arcade frame
```

---

## 4. File Descriptions

### index.html
**Purpose:** Main landing page and game library interface

**Contents:**
- Landing section with hero image and call-to-action
- 3D image marquee showcasing game screenshots
- Category filter tabs (All, Action, Platformer, Puzzle, Shooter, RPG, Sports)
- Games grid rendered dynamically via JavaScript
- Game modal with iframe player
- Music controls and user welcome display
- Logout functionality

**Key Elements:**
- Header buttons: REGISTER and LOGIN links
- Navbar with logo, music toggle, and user controls
- Retro grid canvas background
- Modal system for in-page game playing

---

### login.html
**Purpose:** User authentication page

**Contents:**
- PlayStation wallpaper background with overlay
- Login form with username and password fields
- Form validation
- Error message display
- Link hint for demo credentials (triple_zee / 123456)

**CSS Classes Used:** `login-page`, `login-background`, `login-box`, `login-input`, `login-btn`

---

### register.html
**Purpose:** User registration page

**Contents:**
- Same styling as login page (uses styles.css)
- Registration form with fields: Username, Email, Password, Confirm Password
- Client-side validation:
  - All fields required
  - Email must contain "@"
  - Password minimum 6 characters
  - Passwords must match
- Success message display
- Link to login page

---

### styles.css
**Purpose:** Complete stylesheet for all pages (1,230 lines)

**Contents:**
- **Login Page Styles:** `login-page`, `login-box`, `login-input`, `login-btn`
- **Landing Page Styles:** `landing-section`, `landing-content`, floating animations
- **3D Marquee Styles:** Rotating image gallery with 3D transforms
- **Games Grid:** Card layouts, thumbnails, play buttons
- **Modal System:** Game player overlay with arcade frame
- **Retro Effects:** CRT scanlines, glowing text, shimmer animations
- **Responsive Design:** Media queries for mobile adaptation

**Key Design Tokens:**
- Background: `#1a1a1a`, `#111`, `#2a2a2a`
- Borders/Accents: `#666`, `#888`, `#999`
- Text: `#cccccc`, `#ccc`, `#aaa`
- Error: `#e74c3c`
- Success: `#4CAF50`

---

### script.js
**Purpose:** Main application logic for the game library

**Key Functions:**
```javascript
// Game data array
const games = [...]; // 8 games with id, title, category, thumbnail, iframeUrl

// Core functions
renderGames(filteredGames)    // Renders game cards to the grid
filterGames(category)         // Filters games by category
openModal(gameId)             // Opens game in modal iframe
closeModal()                  // Closes modal and cleans up
scrollToGames()              // Smooth scroll to games section

// Event Listeners
- Tab buttons for category filtering
- Play buttons on game cards
- Modal close (X button, overlay click, Escape key)
- Music toggle button
- Logout button (clears localStorage)
```

**Features:**
- Image fallback system (placeholder if thumbnail fails to load)
- Display-only mode for DOOM (shows alert instead of loading)
- EmulatorJS script cleanup on modal close

---

### login.js
**Purpose:** Login form handling and authentication

**Key Functions:**
```javascript
// Authentication
fetch('users.json')          // Loads user data
validateCredentials()        // Checks username/password match

// UI Feedback
showError()                  // Displays error message with animation
showLoginSuccess()          // Shows green success state
shakeForm()                 // Error shake animation

// Session Management
localStorage.setItem('isLoggedIn', 'true');
localStorage.setItem('currentUser', JSON.stringify(user));
```

**Demo Credentials:**
- Username: `triple_zee`
- Password: `123456`

---

### retro-grid.js
**Purpose:** Animated retro grid background using Canvas API

**Class: RetroGrid**
```javascript
constructor(canvasId, options)
- gridColor: '#666'
- showScanlines: true
- glowEffect: true

Methods:
- drawGrid()        // Draws vertical and horizontal grid lines
- drawScanlines()   // Adds CRT-style scanlines
- animate()         // Continuous animation loop
- resizeCanvas()    // Handles window resize
```

**Visual Effects:**
- Moving grid lines with glow effect
- Subtle scanline overlay
- Gradient background

---

### users.json
**Purpose:** User credential storage

**Contents:**
```json
{
  "users": [
    {
      "username": "triple_zee",
      "password": "123456",
      "role": "player"
    }
  ]
}
```

**Note:** In a production environment, this would be replaced with a proper database and encrypted passwords.

---

## 5. Database Design

**Storage Method:** Client-side JSON file (users.json) + localStorage for sessions

### User Data Structure

| Field | Type | Description |
|-------|------|-------------|
| `username` | String | Unique user identifier (e.g., "triple_zee") |
| `password` | String | Plain text password (demo purposes only) |
| `role` | String | User role (e.g., "player") |

### Session Storage (localStorage)

| Key | Value | Purpose |
|-----|-------|---------|
| `isLoggedIn` | "true" / "false" | Tracks authentication status |
| `currentUser` | JSON string | Stores logged-in user object |

### Sample User Record
```json
{
  "username": "triple_zee",
  "password": "123456",
  "role": "player"
}
```

---

## 6. Features List

### Core Features
1. **Game Library** - Browse 8 classic retro games
2. **Category Filtering** - Filter games by: All, Action, Platformer, Puzzle, Shooter, RPG, Sports
3. **In-Page Game Player** - Games run in iframe modal without leaving the page
4. **User Registration** - Create account with validation
5. **User Login** - Session-based authentication with localStorage
6. **User Logout** - Clear session and return to login

### UI/UX Features
7. **Retro Aesthetic Design** - CRT scanlines, pixel fonts, dark theme
8. **Animated Background** - Canvas-based moving grid effect
9. **3D Image Marquee** - Rotating showcase of game screenshots
10. **Responsive Game Cards** - Auto-grid layout with hover effects
11. **Image Fallback System** - Placeholder text if thumbnails fail
12. **Music Controls** - Play/pause background music
13. **Welcome Display** - Personalized greeting for logged-in users
14. **Modal Animations** - Smooth open/close transitions

### Technical Features
15. **Client-Side Validation** - Form validation before submission
16. **Session Persistence** - Stay logged in across page refreshes
17. **Image Error Handling** - Graceful fallback for broken images
18. **Keyboard Support** - Escape key to close modal
19. **Smooth Scrolling** - Animated scroll to games section

---

## 7. How to Run the Project Locally

### Method 1: Direct File Opening (Limited)
1. Extract the project folder to any location
2. Double-click `index.html`
3. **Note:** Some features (like fetch API for users.json) may require a local server

### Method 2: Local Server (Recommended)

#### Option A: VS Code Live Server
1. Install VS Code
2. Install "Live Server" extension
3. Open project folder in VS Code
4. Right-click `index.html` → "Open with Live Server"
5. Browser opens at `http://127.0.0.1:5500/`

#### Option B: Python HTTP Server
```bash
# Navigate to project folder
cd retro-vault

# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Open browser to http://localhost:8000
```

#### Option C: Node.js http-server
```bash
# Install globally
npm install -g http-server

# Run server
cd retro-vault
http-server -p 8080

# Open browser to http://localhost:8080
```

#### Option D: PHP Built-in Server
```bash
cd retro-vault
php -S localhost:8000
```

### Testing the Login
Use these demo credentials:
- **Username:** `triple_zee`
- **Password:** `123456`

---

## 8. Games List

| Game Title | Category | Folder Name | Image File | Status |
|------------|----------|-------------|------------|--------|
| PAC-MAN | Action | pacman-master | pacman.jpg | Playable |
| SUPER MARIO | Platformer | FullScreenMario-master | mario1.jpg | Playable |
| MINESWEEPER | Puzzle | minesweeper-js-main | minesweaper.jpg | Playable |
| TETRIS | Puzzle | Tetris-master | tertis.jpg | Playable |
| BOMBERMAN | Action | bomberman-develop* | bomberman.jpg | Playable |
| SONIC | Platformer | crazygames.com (external) | sonic.jpg | Playable |
| TIC TAC TOE | Puzzle | tic-tac-toe-js-master | tic tac toe.jpg | Playable |
| DOOM | Shooter | web-doom-master | DOOM (1993).jpg | Display Only |

*Note: BOMBERMAN folder reference in code is `bomberman-develop/bomberman-develop/`, but actual folder structure may vary.

### Game URLs (from script.js)
| Game | iframe URL |
|------|------------|
| PAC-MAN | `games/pacman-master/pacman-master/index.html` |
| SUPER MARIO | `games/FullScreenMario-master/FullScreenMario-master/mario.html` |
| MINESWEEPER | `games/minesweeper-js-main/minesweeper-js-main/index.html` |
| TETRIS | `games/Tetris-master/Tetris-master/index.html` |
| BOMBERMAN | `games/bomberman-develop/bomberman-develop/index.html` |
| SONIC | `https://www.crazygames.com/embed/sonic` |
| TIC TAC TOE | `games/tic-tac-toe-js-master/tic-tac-toe-js-master/index.html` |
| DOOM | `#` (display only) |

---

## 9. Known Limitations

### Security
- **Plain text passwords** - Stored in users.json without encryption
- **No server-side validation** - Authentication can be bypassed by modifying localStorage
- **No HTTPS** - Data transmitted in plain text (if hosted)
- **Client-side only** - All user data visible in browser dev tools

### Functionality
- **No real database** - User data in JSON file, not persistent across different browsers
- **Single user session** - No multi-user support
- **DOOM display only** - Game shows alert instead of loading (commented as "display only")
- **External iframe dependency** - Sonic game relies on CrazyGames availability
- **No save progress** - Game states are not saved

### Compatibility
- **Iframe blocking** - Some games may not load due to X-Frame-Options headers
- **Mobile responsiveness** - Design optimized for desktop; mobile experience limited
- **Browser compatibility** - Canvas effects and modern CSS may not work in older browsers
- **Audio autoplay** - Background music may be blocked by browser autoplay policies

### Performance
- **Canvas animation** - Retro grid uses continuous animation, may impact battery life
- **Image loading** - All thumbnails load on page load, no lazy loading for marquee
- **No caching strategy** - Static assets not optimized for caching

---

## 10. Future Improvements

### Security & Backend
- [ ] Implement proper backend with PHP/Node.js and MySQL/MongoDB
- [ ] Add password hashing (bcrypt/argon2)
- [ ] Implement JWT or session-based authentication
- [ ] Add HTTPS support
- [ ] Input sanitization and CSRF protection

### Features
- [ ] **User Profile Page** - View and edit user information
- [ ] **Game Favorites** - Save preferred games to a personal list
- [ ] **Game Ratings** - Rate and review games
- [ ] **Play History** - Track recently played games
- [ ] **Leaderboard** - High scores for applicable games
- [ ] **Search Function** - Search games by name or category
- [ ] **Game Uploads** - Allow users to submit new games

### UI/UX
- [ ] **Mobile Responsive Design** - Optimize for tablets and smartphones
- [ ] **Dark/Light Theme Toggle** - Alternative color schemes
- [ ] **Accessibility** - ARIA labels, keyboard navigation, screen reader support
- [ ] **Loading States** - Skeleton screens and loading spinners
- [ ] **Toast Notifications** - Replace alerts with non-blocking notifications
- [ ] **Fullscreen Mode** - Expand games to fullscreen

### Performance
- [ ] **Lazy Loading** - Load images and games on demand
- [ ] **Code Splitting** - Separate JavaScript bundles per page
- [ ] **Asset Optimization** - Compress images and minify CSS/JS
- [ ] **Service Worker** - Offline support and caching
- [ ] **CDN Integration** - Host static assets on CDN

### Deployment
- [ ] **Docker Containerization** - Easy deployment and scaling
- [ ] **Cloud Hosting** - Deploy to Vercel, Netlify, or AWS
- [ ] **CI/CD Pipeline** - Automated testing and deployment
- [ ] **Analytics** - Track user engagement and popular games

---

## Credits & Acknowledgments

- **Fonts:** Google Fonts (Press Start 2P by Cody Jones, VT323 by Peter Hull)
- **Games:** Open-source game clones and remakes from GitHub
- **Images:** Various retro gaming wallpapers and promotional materials
- **Music:** SoundHelix (soundhelix.com)

---

**Document Version:** 1.0  
**Last Updated:** April 2026  
**Author:** Retro Vault Development Team
