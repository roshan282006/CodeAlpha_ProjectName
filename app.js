// --- Gallery Image Data ---
const galleryData = [
  {
    id: 1,
    title: "Misty Mountain Sunset",
    category: "nature",
    description: "Cinematic sunset over sharp mountain ridges, casting glowing pink and orange hues through a pine-filled valley blanketed in soft morning mist.",
    url: "assets/images/nature_mountains.png",
    photographer: "Aiden Vance"
  },
  {
    id: 2,
    title: "Enchanted Sunlit Trail",
    category: "nature",
    description: "An ancient forest path dappled with warm golden sunbeams breaking through a canopy of old oaks, covered in soft emerald moss and forest flora.",
    url: "assets/images/nature_forest.png",
    photographer: "Evelyn Moss"
  },
  {
    id: 3,
    title: "Bioluminescent Shoreline",
    category: "nature",
    description: "Ethereal blue neon waves crash onto a dark volcanic sand beach under a brilliant, cloudless sky featuring a detailed view of the Milky Way.",
    url: "assets/images/nature_ocean.png",
    photographer: "Kai Winters"
  },
  {
    id: 4,
    title: "Neon Rain Cityscape",
    category: "architecture",
    description: "A rain-slicked cyberpunk street reflecting vibrant pink, cyan, and gold neon signs, surrounded by towering geometric skyscrapers and futuristic skyways.",
    url: "assets/images/arch_cyberpunk.png",
    photographer: "Kenzo Sato"
  },
  {
    id: 5,
    title: "Minimalist Concrete Curves",
    category: "architecture",
    description: "A striking piece of modern raw concrete architecture defined by bold sweeping curves, deep geometric shadows, and a clean minimalist aesthetic.",
    url: "assets/images/arch_minimalist.png",
    photographer: "Elena Rostova"
  },
  {
    id: 6,
    title: "Cybernetic Gothic Cathedral",
    category: "architecture",
    description: "The interior of an imposing gothic cathedral where traditional stone arches frame massive stained glass windows glowing with neon geometric patterns.",
    url: "assets/images/arch_cathedral.png",
    photographer: "Marcus Finch"
  },
  {
    id: 7,
    title: "Nebulous Stellar Nursery",
    category: "space",
    description: "A detailed cosmic view showing swirls of magenta and purple stellar dust clouds pocketed by brilliant newborn star clusters in deep space.",
    url: "assets/images/space_nebula.png",
    photographer: "Dr. Sarah Neil"
  },
  {
    id: 8,
    title: "Outpost on Martian Sands",
    category: "space",
    description: "A pressurized research dome standing resilient against a crimson Martian dust storm, with astronauts exploring the terrain under twin moons.",
    url: "assets/images/space_mars.png",
    photographer: "Commander Leo Gray"
  },
  {
    id: 9,
    title: "The Great Spiral Galaxy",
    category: "space",
    description: "A grand cosmic perspective of a massive rotating spiral galaxy, featuring a blazing core, cosmic dust lanes, and trailing blue arms of hot stars.",
    url: "assets/images/space_galaxy.png",
    photographer: "Stella Nova"
  }
];

// --- Application State ---
let currentCategory = "all";
let searchQuery = "";
let activeImageIndex = 0;
let filteredImages = [...galleryData];

// --- DOM Elements ---
const galleryGrid = document.getElementById("galleryGrid");
const filterTabsContainer = document.getElementById("filterTabs");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearch");

// Lightbox Elements
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxLoader = document.getElementById("lightboxLoader");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxCloseBtn = document.getElementById("lightboxClose");
const lightboxPrevBtn = document.getElementById("lightboxPrev");
const lightboxNextBtn = document.getElementById("lightboxNext");

// Lightbox Info Panel Elements
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxAuthor = document.getElementById("lightboxAuthor");
const lightboxDesc = document.getElementById("lightboxDesc");
const lightboxThumbs = document.getElementById("lightboxThumbs");

// Lightbox Action Buttons
const downloadBtn = document.getElementById("downloadBtn");
const shareBtn = document.getElementById("shareBtn");
const toast = document.getElementById("toast");

// --- Touch Handling State (Swipe) ---
let touchStartX = 0;
let touchEndX = 0;

// --- Initialize Gallery ---
function init() {
  renderFilterTabs();
  renderGallery();
  setupEventListeners();
}

// --- Render Category Filter Tabs ---
function renderFilterTabs() {
  const categories = ["all", "nature", "architecture", "space"];
  
  filterTabsContainer.innerHTML = "";
  
  categories.forEach(category => {
    // Count how many items in this category
    const count = category === "all" 
      ? galleryData.length 
      : galleryData.filter(img => img.category === category).length;
      
    const tabBtn = document.createElement("button");
    tabBtn.className = `filter-btn ${category === currentCategory ? "active" : ""}`;
    tabBtn.dataset.category = category;
    
    // Capitalize category name
    const label = category.charAt(0).toUpperCase() + category.slice(1);
    
    tabBtn.innerHTML = `
      ${label}
      <span class="filter-count">${count}</span>
    `;
    
    tabBtn.addEventListener("click", () => {
      // Toggle active states
      document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
      tabBtn.classList.add("active");
      
      currentCategory = category;
      renderGallery();
    });
    
    filterTabsContainer.appendChild(tabBtn);
  });
}

// --- Render Gallery Grid ---
function renderGallery() {
  // Filter by category and search query
  filteredImages = galleryData.filter(item => {
    const matchesCategory = currentCategory === "all" || item.category === currentCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.photographer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Clear grid
  galleryGrid.innerHTML = "";

  if (filteredImages.length === 0) {
    galleryGrid.innerHTML = `
      <div class="no-results">
        <svg class="no-results-icon" xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
        </svg>
        <h3 class="no-results-title">No images found</h3>
        <p>Try searching for a different keyword or selecting a different category.</p>
      </div>
    `;
    return;
  }

  // Generate cards
  filteredImages.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "gallery-card";
    card.dataset.index = index;
    
    card.innerHTML = `
      <div class="card-img-wrapper">
        <img src="${item.url}" alt="${item.title}" loading="lazy">
        <div class="card-overlay">
          <span class="card-category">${item.category}</span>
          <h3 class="card-title">${item.title}</h3>
          <p class="card-desc">${item.description}</p>
          <div class="card-footer">
            <span class="card-author">By <span>${item.photographer}</span></span>
            <button class="card-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              View
            </button>
          </div>
        </div>
      </div>
    `;

    card.addEventListener("click", () => {
      openLightbox(index);
    });

    galleryGrid.appendChild(card);
  });
}

// --- Lightbox Operations ---
function openLightbox(index) {
  activeImageIndex = index;
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden"; // Disable background scrolling
  updateLightboxContent();
  renderLightboxThumbnails();
}

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = ""; // Enable background scrolling
  lightboxImg.classList.remove("loaded");
}

function navigateLightbox(direction) {
  if (filteredImages.length <= 1) return;
  
  // Transition out
  lightboxImg.classList.remove("loaded");
  
  // Wait brief moment for transition to trigger
  setTimeout(() => {
    activeImageIndex = (activeImageIndex + direction + filteredImages.length) % filteredImages.length;
    updateLightboxContent();
    updateActiveThumbnail();
  }, 150);
}

function updateLightboxContent() {
  const currentImage = filteredImages[activeImageIndex];
  if (!currentImage) return;

  // Show loader, hide image
  lightboxLoader.classList.add("active");
  
  // Preload image object
  const tempImg = new Image();
  tempImg.src = currentImage.url;
  
  tempImg.onload = () => {
    lightboxImg.src = currentImage.url;
    lightboxImg.alt = currentImage.title;
    lightboxImg.classList.add("loaded");
    lightboxLoader.classList.remove("active");
  };

  // Update text elements
  lightboxCounter.textContent = `${activeImageIndex + 1} / ${filteredImages.length}`;
  lightboxTitle.textContent = currentImage.title;
  lightboxCategory.textContent = currentImage.category;
  lightboxAuthor.innerHTML = `By <span>${currentImage.photographer}</span>`;
  lightboxDesc.textContent = currentImage.description;
}

function renderLightboxThumbnails() {
  lightboxThumbs.innerHTML = "";
  
  filteredImages.forEach((item, index) => {
    const thumb = document.createElement("div");
    thumb.className = `lightbox-thumb ${index === activeImageIndex ? "active" : ""}`;
    thumb.dataset.index = index;
    thumb.innerHTML = `<img src="${item.url}" alt="${item.title}">`;
    
    thumb.addEventListener("click", () => {
      if (index === activeImageIndex) return;
      lightboxImg.classList.remove("loaded");
      setTimeout(() => {
        activeImageIndex = index;
        updateLightboxContent();
        updateActiveThumbnail();
      }, 150);
    });
    
    lightboxThumbs.appendChild(thumb);
  });
}

function updateActiveThumbnail() {
  const thumbs = document.querySelectorAll(".lightbox-thumb");
  thumbs.forEach((thumb, idx) => {
    if (idx === activeImageIndex) {
      thumb.classList.add("active");
      // Scroll thumbnail into view if overflowed
      thumb.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    } else {
      thumb.classList.remove("active");
    }
  });
}

// --- Download & Share ---
function triggerDownload() {
  const currentImage = filteredImages[activeImageIndex];
  if (!currentImage) return;

  // Create temporary link element
  const link = document.createElement("a");
  link.href = currentImage.url;
  link.download = `${currentImage.title.toLowerCase().replace(/\s+/g, "_")}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  showToast("Image download started!");
}

function triggerShare() {
  const currentImage = filteredImages[activeImageIndex];
  if (!currentImage) return;

  const shareData = {
    title: currentImage.title,
    text: `Check out "${currentImage.title}" by ${currentImage.photographer} in this Premium Gallery!`,
    url: window.location.href
  };

  // Check if Web Share API is supported
  if (navigator.share) {
    navigator.share(shareData)
      .then(() => showToast("Shared successfully!"))
      .catch((err) => console.log("Share failed: ", err));
  } else {
    // Fallback: Copy link to clipboard
    const textToCopy = `${shareData.text} - ${shareData.url}`;
    navigator.clipboard.writeText(textToCopy)
      .then(() => showToast("Gallery link copied to clipboard!"))
      .catch(() => showToast("Failed to copy link."));
  }
}

function showToast(message) {
  toast.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    ${message}
  `;
  toast.classList.add("active");
  
  setTimeout(() => {
    toast.classList.remove("active");
  }, 3000);
}

// --- Swipe Gestures for Mobile ---
function handleSwipe() {
  const swipeThreshold = 50; // Minimum swipe distance in px
  const diffX = touchEndX - touchStartX;
  
  if (Math.abs(diffX) > swipeThreshold) {
    if (diffX > 0) {
      // Swiped right -> Show previous
      navigateLightbox(-1);
    } else {
      // Swiped left -> Show next
      navigateLightbox(1);
    }
  }
}

// --- Setup Event Listeners ---
function setupEventListeners() {
  // Real-time Search Input
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderGallery();
  });

  // Lightbox Close
  lightboxCloseBtn.addEventListener("click", closeLightbox);
  
  // Lightbox Navigation
  lightboxPrevBtn.addEventListener("click", () => navigateLightbox(-1));
  lightboxNextBtn.addEventListener("click", () => navigateLightbox(1));
  
  // Click outside image in lightbox to close
  lightbox.addEventListener("click", (e) => {
    // Close if click target is main overlay container or nav container background (not images/info panels/buttons)
    if (e.target === lightbox || e.target === document.querySelector(".lightbox-image-container") || e.target === document.querySelector(".lightbox-main")) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    
    if (e.key === "ArrowLeft") {
      navigateLightbox(-1);
    } else if (e.key === "ArrowRight") {
      navigateLightbox(1);
    } else if (e.key === "Escape") {
      closeLightbox();
    }
  });

  // Actions
  downloadBtn.addEventListener("click", triggerDownload);
  shareBtn.addEventListener("click", triggerShare);

  // Swipe detection on Lightbox Image Container
  const imgContainer = document.querySelector(".lightbox-image-container");
  imgContainer.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  imgContainer.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });
}

// Run init on DOM Content Loaded
document.addEventListener("DOMContentLoaded", init);
