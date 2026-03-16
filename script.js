const API_BASE_URL = 'https://dattebayo-api.onrender.com';
let currentPage = 1;
const limitPerPage = 9; // 3x3 grid = 9 items
let isSearching = false;
let currentSearchQuery = '';

// DOM Elements
const photoGrid = document.getElementById('photoGrid');
const loadingIndicator = document.getElementById('loadingIndicator');
const noResults = document.getElementById('noResults');
const prevPageBtn = document.getElementById('prevPageBtn');
const nextPageBtn = document.getElementById('nextPageBtn');
const pageInfo = document.getElementById('pageInfo');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchCharacters(currentPage);
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Pagination
    prevPageBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            fetchWithCurrentState();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    nextPageBtn.addEventListener('click', () => {
        currentPage++;
        fetchWithCurrentState();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Search
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
}

function handleSearch() {
    const query = searchInput.value.trim();
    if (query) {
        isSearching = true;
        currentSearchQuery = query;
        currentPage = 1; // Reset to page 1 on new search
        searchCharacters(query, currentPage);
    } else {
        if (isSearching) {
            // Cleared search, go back to normal feed
            isSearching = false;
            currentSearchQuery = '';
            currentPage = 1;
            fetchCharacters(currentPage);
        }
    }
}

function fetchWithCurrentState() {
    if (isSearching) {
        searchCharacters(currentSearchQuery, currentPage);
    } else {
        fetchCharacters(currentPage);
    }
}

// Fetch general characters Feed
async function fetchCharacters(page) {
    showLoading(true);
    try {
        // Because we only want characters with images for a photo feed, 
        // we might need to fetch slightly more and filter on client side if the API doesn't support image filtering directly.
        // However, Dattebayo API has robust data; most top characters have images.
        // We'll fetch the exact pagination count and rely on rendering fallback if an image is missing.
        const response = await fetch(`${API_BASE_URL}/characters?limit=${limitPerPage}&page=${page}`);
        
        if (!response.ok) throw new Error('Falha ao buscar dados');
        
        const data = await response.json();
        renderPhotos(data.characters);
        updatePagination(data.currentPage, data.total);
    } catch (error) {
        console.error('Error fetching characters:', error);
        photoGrid.innerHTML = `<div class="no-results"><p>Erro ao conectar com a API do Dattebayo.</p></div>`;
    } finally {
        showLoading(false);
    }
}

// Search specific characters by Name
async function searchCharacters(name, page) {
    showLoading(true);
    try {
        const response = await fetch(`${API_BASE_URL}/characters?name=${encodeURIComponent(name)}&limit=${limitPerPage}&page=${page}`);
        
        if (!response.ok) {
            // API usually returns 404 for no matches
            noResults.classList.remove('hidden');
            photoGrid.innerHTML = '';
            updatePagination(1, 0);
            return;
        }

        const data = await response.json();
        
        if (data.characters && data.characters.length > 0) {
            renderPhotos(data.characters);
            updatePagination(data.currentPage, data.total);
            noResults.classList.add('hidden');
        } else {
            photoGrid.innerHTML = '';
            noResults.classList.remove('hidden');
            updatePagination(1, 0);
        }
    } catch (error) {
        console.error('Error searching characters:', error);
        photoGrid.innerHTML = '';
        noResults.classList.remove('hidden');
    } finally {
        showLoading(false);
    }
}

function renderPhotos(characters) {
    // If no characters, ensure grid is empty
    if (!characters || characters.length === 0) {
        photoGrid.innerHTML = '';
        return;
    }

    const html = characters.map(char => {
        // Find best image or use a placeholder
        const imageUrl = char.images && char.images.length > 0 
            ? char.images[0] 
            : 'https://via.placeholder.com/400x400/1E1E1E/A0A0A0?text=Sem+Foto';
            
        // Get character initial for the fake avatar
        const initial = char.name.charAt(0).toUpperCase();

        // Join titles or use village as subtitle
        let subtitle = 'Ninja';
        if (char.titles && char.titles.length > 0) {
            subtitle = char.titles[0];
        } else if (char.personal && char.personal.affiliation && char.personal.affiliation.length > 0) {
            subtitle = char.personal.affiliation[0];
        }

        return `
            <article class="post-card">
                <div class="post-header">
                    <div class="post-avatar">${initial}</div>
                    <div class="post-user-info">
                        <h3>${char.name}</h3>
                        <p>${subtitle}</p>
                    </div>
                </div>
                <div class="post-image-container">
                    <img src="${imageUrl}" alt="${char.name}" class="post-image" onerror="this.src='https://via.placeholder.com/400x400/1E1E1E/A0A0A0?text=Imagem+Indisponível'">
                </div>
                <div class="post-actions">
                    <i class='bx bx-heart action-icon heart'></i>
                    <i class='bx bx-message-rounded action-icon'></i>
                    <i class='bx bx-share action-icon'></i>
                    <i class='bx bx-bookmark action-icon' style="margin-left: auto;"></i>
                </div>
                <div class="post-caption">
                    <span>${char.name}</span> Publicação atualizada da base de dados ninja.
                </div>
            </article>
        `;
    }).join('');

    photoGrid.innerHTML = html;
}

function updatePagination(current, totalItems) {
    currentPage = current;
    const totalPages = Math.ceil(totalItems / limitPerPage);
    
    pageInfo.textContent = `Página ${currentPage} de ${totalPages || 1}`;
    
    prevPageBtn.disabled = currentPage <= 1;
    // Disable next if we reached total pages, or if totalItems is 0
    nextPageBtn.disabled = totalPages === 0 || currentPage >= totalPages;
}

function showLoading(isLoading) {
    if (isLoading) {
        loadingIndicator.classList.remove('hidden');
        photoGrid.innerHTML = '';
        noResults.classList.add('hidden');
    } else {
        loadingIndicator.classList.add('hidden');
    }
}
