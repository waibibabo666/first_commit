// 艺术作品数据
const artworks = [
    {
        id: 1,
        title: "梦幻森林",
        description: "用水彩描绘的奇幻森林，充满童话色彩，温暖的色调让人感受到自然的魅力。",
        type: "水彩",
        date: "2023-10-15",
        likes: 128,
        color: "#a6c1ee"
    },
    {
        id: 2,
        title: "卡通小兔",
        description: "可爱的卡通兔子形象设计，圆圆的脸蛋和大大的眼睛，充满童趣。",
        type: "卡通",
        date: "2023-09-22",
        likes: 156,
        color: "#ff9a9e"
    },
    {
        id: 3,
        title: "星空幻想",
        description: "数码绘制的星空场景，梦幻的银河和闪烁的星星，展现宇宙的神秘之美。",
        type: "数码",
        date: "2023-11-05",
        likes: 89,
        color: "#fbc2eb"
    },
    {
        id: 4,
        title: "春日野餐",
        description: "水彩风格的春日野餐场景，清新的色彩和轻松的氛围，让人心情愉悦。",
        type: "水彩",
        date: "2023-04-18",
        likes: 203,
        color: "#a6c1ee"
    },
    {
        id: 5,
        title: "机器人伙伴",
        description: "未来风格的卡通机器人设计，可爱的外观加上科技元素，充满想象力。",
        type: "卡通",
        date: "2023-08-30",
        likes: 175,
        color: "#ff9a9e"
    },
    {
        id: 6,
        title: "海底世界",
        description: "数码创作的海底奇幻场景，色彩斑斓的珊瑚和海洋生物，展现海洋的神秘。",
        type: "数码",
        date: "2023-07-12",
        likes: 142,
        color: "#fbc2eb"
    },
    {
        id: 7,
        title: "秋日落叶",
        description: "水彩表现的秋日落叶场景，金黄的色调和飘落的树叶，充满季节感。",
        type: "水彩",
        date: "2023-10-28",
        likes: 97,
        color: "#a6c1ee"
    },
    {
        id: 8,
        title: "蛋糕小屋",
        description: "童话风格的甜点小屋设计，整个房子看起来就像一块大蛋糕，甜蜜可爱。",
        type: "卡通",
        date: "2023-06-14",
        likes: 218,
        color: "#ff9a9e"
    }
];

// DOM元素
const navButtons = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const artworksGrid = document.getElementById('artworks-grid');
const countElement = document.getElementById('count');
const noResults = document.getElementById('no-results');
const artModal = document.getElementById('art-modal');
const closeModal = document.querySelector('.close-btn');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalType = document.getElementById('modal-type');
const modalDate = document.getElementById('modal-date');
const modalLikes = document.getElementById('modal-likes');

// 当前筛选状态
let currentFilter = 'all';
let currentSearch = '';

// 初始化页面
document.addEventListener('DOMContentLoaded', () => {
    // 生成作品卡片
    renderArtworks(artworks);
    
    // 设置导航切换
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const pageId = button.getAttribute('data-page');
            switchPage(pageId);
            
            // 更新按钮状态
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
    
    // 设置筛选按钮
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            currentFilter = button.getAttribute('data-filter');
            
            // 更新按钮状态
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // 重新渲染作品
            filterAndRender();
        });
    });
    
    // 搜索功能
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.toLowerCase();
        filterAndRender();
    });
    
    // 弹窗关闭
    closeModal.addEventListener('click', () => {
        artModal.style.display = 'none';
    });
    
    // 点击弹窗外部关闭
    window.addEventListener('click', (e) => {
        if (e.target === artModal) {
            artModal.style.display = 'none';
        }
    });
    
    // 生成随机图片URL（实际项目中应使用真实图片）
    generatePlaceholderImages();
});

// 切换页面
function switchPage(pageId) {
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.getElementById(`${pageId}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
    }
}

// 渲染作品卡片
function renderArtworks(artworksArray) {
    artworksGrid.innerHTML = '';
    
    if (artworksArray.length === 0) {
        noResults.style.display = 'block';
        countElement.textContent = '0';
        return;
    }
    
    noResults.style.display = 'none';
    countElement.textContent = artworksArray.length;
    
    artworksArray.forEach(art => {
        const artCard = document.createElement('div');
        artCard.className = 'art-card';
        artCard.innerHTML = `
            <div class="art-img-container">
                <img src="https://picsum.photos/400/300?random=${art.id}&blur=2" 
                     alt="${art.title}" 
                     class="art-img"
                     style="background-color: ${art.color}">
            </div>
            <div class="art-info">
                <h3>${art.title}</h3>
                <p>${art.description}</p>
                <div class="art-meta">
                    <span><i class="fas fa-palette"></i> ${art.type}</span>
                    <span><i class="fas fa-heart"></i> ${art.likes}</span>
                </div>
            </div>
        `;
        
        // 点击卡片打开详情
        artCard.addEventListener('click', () => openArtModal(art));
        
        artworksGrid.appendChild(artCard);
    });
}

// 筛选和搜索
function filterAndRender() {
    let filteredArtworks = artworks;
    
    // 按类型筛选
    if (currentFilter !== 'all') {
        filteredArtworks = filteredArtworks.filter(art => art.type === currentFilter);
    }
    
    // 按搜索词筛选
    if (currentSearch) {
        filteredArtworks = filteredArtworks.filter(art => 
            art.title.toLowerCase().includes(currentSearch) || 
            art.description.toLowerCase().includes(currentSearch)
        );
    }
    
    renderArtworks(filteredArtworks);
}

// 打开作品详情弹窗
function openArtModal(art) {
    // 设置弹窗内容
    modalImg.src = `https://picsum.photos/600/400?random=${art.id}`;
    modalImg.alt = art.title;
    modalTitle.textContent = art.title;
    modalDesc.textContent = art.description;
    modalType.textContent = art.type;
    modalDate.textContent = art.date;
    modalLikes.textContent = art.likes;
    
    // 显示弹窗
    artModal.style.display = 'flex';
}

// 生成占位图片（演示用）
function generatePlaceholderImages() {
    // 设置个人头像占位图
    const profileImg = document.getElementById('profile-img');
    if (profileImg) {
        profileImg.onerror = function() {
            this.src = `https://i.pravatar.cc/300?img=${Math.floor(Math.random() * 70)}`;
        };
        // 触发错误以使用备用图片
        profileImg.src = 'images/profile.jpg';
    }
}

// 添加一些交互动画
document.querySelectorAll('.art-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// 随机颜色生成（用于卡片装饰）
function getRandomColor() {
    const colors = ['#ff9a9e', '#a6c1ee', '#fbc2eb', '#84fab0', '#8fd3f4'];
    return colors[Math.floor(Math.random() * colors.length)];
}