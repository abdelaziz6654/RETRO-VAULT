const games = [
  {
    id: 1,
    title: "PAC-MAN",
    category: "Action",
    description: "Classic maze chase game",
    thumbnail: "images/pacman.jpg",
    iframeUrl: "games/pacman-master/pacman-master/index.html"
  },
  {
    id: 2,
    title: "SUPER MARIO",
    category: "Platformer",
    description: "Run and jump through the Mushroom Kingdom",
    thumbnail: "images/mario1.jpg",
    iframeUrl: "games/FullScreenMario-master/FullScreenMario-master/mario.html"
  },
  {
    id: 3,
    title: "MINESWEEPER",
    category: "Puzzle",
    description: "Clear the minefield without triggering a bomb",
    thumbnail: "images/minesweaper.jpg",
    iframeUrl: "games/minesweeper-js-main/minesweeper-js-main/index.html"
  },
  {
    id: 4,
    title: "TETRIS",
    category: "Puzzle",
    description: "Stack the falling blocks perfectly",
    thumbnail: "images/tertis.jpg",
    iframeUrl: "games/Tetris-master/Tetris-master/index.html"
  },
  {
    id: 5,
    title: "BOMBERMAN",
    category: "Action",
    description: "Place bombs and defeat enemies",
    thumbnail: "images/bomberman.jpg",
    iframeUrl: "games/bomberman-develop/bomberman-develop/index.html"
  },
  {
    id: 6,
    title: "SONIC",
    category: "Platformer",
    description: "Speed through levels as the blue hedgehog",
    thumbnail: "images/sonic.jpg",
    iframeUrl: "https://www.crazygames.com/embed/sonic"
  },
  {
    id: 7,
    title: "TIC TAC TOE",
    category: "Puzzle",
    description: "Classic X and O strategy game",
    thumbnail: "images/tic tac toe.jpg",
    iframeUrl: "games/tic-tac-toe-js-master/tic-tac-toe-js-master/index.html"
  },
  {
    id: 8,
    title: "DOOM",
    category: "Shooter",
    description: "Classic first-person shooter",
    thumbnail: "images/DOOM (1993).jpg",
    iframeUrl: "https://ustymukhman.github.io/WebDOOM/public/"
  }
];

// Scroll to games function
function scrollToGames() {
  document.querySelector('.games-container').scrollIntoView({ 
    behavior: 'smooth' 
  });
}

// Music controls
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
let isMusicPlaying = false;

musicToggle.addEventListener("click", function() {
  if (isMusicPlaying) {
    bgMusic.pause();
    musicToggle.textContent = "🔇 Music";
    isMusicPlaying = false;
  } else {
    bgMusic.play().catch(error => {
      console.log("Music play failed:", error);
    });
    musicToggle.textContent = "🔊 Music";
    isMusicPlaying = true;
  }
});

// Auto-start music (optional - remove if you don't want auto-start)
document.addEventListener("DOMContentLoaded", function() {
  // bgMusic.play().catch(error => {
  //   console.log("Auto-play prevented by browser");
  // });
});

// DOM elements
const gamesGrid = document.querySelector("#games-grid");
const tabButtons = document.querySelectorAll(".tab[data-category]");
const modal = document.querySelector("#game-modal");
const modalContent = document.querySelector("#modal-content");
const modalTitle = document.querySelector("#modal-title");
const modalClose = document.querySelector("#modal-close");
const gameIframe = document.querySelector("#game-iframe");
const displayBg = document.querySelector("#display-bg");

// If display-background image fails or does not exist, use simple box modal
if (displayBg && modalContent) {
  displayBg.addEventListener("error", function () {
    modalContent.classList.add("fallback");
  });
  displayBg.addEventListener("load", function () {
    modalContent.classList.remove("fallback");
  });
  if (displayBg.complete && displayBg.naturalWidth === 0) {
    modalContent.classList.add("fallback");
  }
}

// Current filter
let currentCategory = "All";

// Render game cards
function renderGames(filteredGames) {
  gamesGrid.innerHTML = filteredGames
    .map(
      (game) => {
        var thumb = game.thumbnail ? game.thumbnail : "https://placehold.co/280x180/2a2a2a/888?text=" + encodeURIComponent(game.title);
        return `
    <article class="game-card" data-id="${game.id}">
      <div class="game-thumbnail-wrapper">
        <img 
          class="game-thumbnail" 
          src="${thumb}" 
          alt="${game.title}"
          data-title="${game.title}"
          loading="lazy"
        >
        <div class="game-thumbnail-placeholder" style="display: none;">${game.title}</div>
      </div>
      <div class="game-info">
        <h3 class="game-title">${game.title}</h3>
        <p class="game-description">${game.description}</p>
        <button class="play-btn" data-id="${game.id}">PLAY</button>
      </div>
    </article>
  `;
      }
    )
    .join("");

  // Add image fallback and play button listeners
  document.querySelectorAll(".game-thumbnail").forEach((img) => {
    img.addEventListener("error", function () {
      this.style.display = "none";
      var placeholder = this.nextElementSibling;
      if (placeholder && placeholder.classList.contains("game-thumbnail-placeholder")) {
        placeholder.style.display = "flex";
      }
    });
  });

  document.querySelectorAll(".play-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      var id = parseInt(this.getAttribute("data-id"), 10);
      openModal(id);
    });
  });
}

// Filter games by category
function filterGames(category) {
  if (category === "All") {
    return games;
  }
  return games.filter(function (game) {
    return game.category === category;
  });
}

// Open modal with game
function openModal(gameId) {
  var game = games.find(function (g) {
    return g.id === gameId;
  });
  if (!game) return;

  // Games currently under development
  if (game.title === "BOMBERMAN" || game.title === "SONIC") {
    alert(game.title + " - Coming Soon!\n\nThis game is currently under development.");
    return;
  }

  modalTitle.textContent = game.title;
  
  // Clear only the screen area, preserve modal structure
  var screenArea = document.querySelector(".modal-screen-area");
  if (screenArea) {
    screenArea.innerHTML = '';
  }
  
  // Create iframe for game
  var iframe = document.createElement("iframe");
  iframe.src = game.iframeUrl;
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.border = "none";
  iframe.id = "game-iframe";
  iframe.setAttribute('allowfullscreen', '');
  iframe.setAttribute('allow', 'fullscreen');
  
  if (screenArea) {
    screenArea.appendChild(iframe);
  } else {
    // Fallback if screen area doesn't exist — always include fullscreen button
    modalContent.innerHTML = `
      <div class="modal-header">
        <h2 id="modal-title" class="modal-title">${game.title}</h2>
        <button id="modal-close" class="modal-close" aria-label="Close">X</button>
      </div>
      <div class="modal-arcade-frame">
        <img id="display-bg" class="display-bg" src="images/games diplay background" alt="Arcade display">
        <div class="modal-screen-area">
        </div>
      </div>
      <div class="modal-footer">
        <button id="fullscreen-btn" class="fullscreen-btn">&#x26F6; FULLSCREEN</button>
        <button id="exit-game-btn" class="exit-game-btn">EXIT GAME</button>
      </div>
    `;
    document.querySelector(".modal-screen-area").appendChild(iframe);
  }
  
  // Re-attach event listeners for new elements
  var newCloseBtn = document.getElementById("modal-close");
  var newExitBtn = document.getElementById("exit-game-btn");
  
  if (newCloseBtn) {
    newCloseBtn.addEventListener("click", closeModal);
  }
  if (newExitBtn) {
    newExitBtn.addEventListener("click", closeModal);
  }
  // Hide fullscreen button for Mario
  var fsBtn = document.getElementById('fullscreen-btn');
  if (fsBtn) {
    fsBtn.style.display = (game.title === "SUPER MARIO") ? "none" : "";
  }

  modal.classList.add("active");
  document.body.classList.add("modal-open");
}

// Close modal
function closeModal() {
  // Exit fullscreen first if active
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    var exitFS = document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen || document.msExitFullscreen;
    if (exitFS) exitFS.call(document);
  }

  modal.classList.remove("active");
  document.body.classList.remove("modal-open");

  // Only clear the iframe inside the screen area — preserve the modal skeleton
  var screenArea = document.querySelector('.modal-screen-area');
  if (screenArea) {
    screenArea.innerHTML = '';
  }

  // Reset fullscreen button label
  var fsBtn = document.getElementById('fullscreen-btn');
  if (fsBtn) fsBtn.textContent = '\u26F6 FULLSCREEN';

  // Remove any emulator scripts
  var scripts = document.querySelectorAll('script[src*="EmulatorJS-main"]');
  scripts.forEach(function(script) { script.remove(); });

  // Scroll back to games section
  setTimeout(function() {
    document.querySelector('.games-container').scrollIntoView({ behavior: 'smooth' });
  }, 100);
}

// Fullscreen functionality — target the iframe itself so the game fills the screen
function toggleFullscreen() {
  var iframe = document.getElementById('game-iframe');
  if (!iframe) return;

  if (!document.fullscreenElement && !document.webkitFullscreenElement) {
    var requestFS = iframe.requestFullscreen
      || iframe.webkitRequestFullscreen
      || iframe.mozRequestFullScreen
      || iframe.msRequestFullscreen;
    if (requestFS) {
      requestFS.call(iframe).catch(function(err) {
        console.log('Fullscreen request failed:', err);
      });
    }
  } else {
    var exitFS = document.exitFullscreen
      || document.webkitExitFullscreen
      || document.mozCancelFullScreen
      || document.msExitFullscreen;
    if (exitFS) exitFS.call(document);
  }
}

// Keep button label in sync with actual fullscreen state (works after Escape key too)
function syncFullscreenBtn() {
  var btn = document.getElementById('fullscreen-btn');
  if (!btn) return;
  var isFS = !!(document.fullscreenElement || document.webkitFullscreenElement);
  btn.textContent = isFS ? '\u2715 EXIT FULLSCREEN' : '\u26F6 FULLSCREEN';
}
document.addEventListener('fullscreenchange', syncFullscreenBtn);
document.addEventListener('webkitfullscreenchange', syncFullscreenBtn);

// Event delegation so button works even after modal HTML is rebuilt
document.addEventListener('click', function(e) {
  if (e.target && e.target.id === 'fullscreen-btn') {
    toggleFullscreen();
  }
});

// Tab click handlers
tabButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    var category = this.getAttribute("data-category");
    currentCategory = category;

    tabButtons.forEach(function (b) {
      b.classList.remove("active");
    });
    this.classList.add("active");

    var filtered = filterGames(category);
    renderGames(filtered);
  });
});

// Modal close button
modalClose.addEventListener("click", closeModal);

// Exit game button
const exitGameBtn = document.getElementById("exit-game-btn");
if (exitGameBtn) {
  exitGameBtn.addEventListener("click", closeModal);
}

// Close modal when clicking overlay (outside content)
modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    closeModal();
  }
});

// Close modal on Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && modal.classList.contains("active")) {
    closeModal();
  }
});

// Initial render
renderGames(filterGames("All"));
