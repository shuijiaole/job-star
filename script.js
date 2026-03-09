const mockJobs = [
    {
        id: 1,
        company: "中车株机",
        logo: "🚆",
        industry: "轨道交通装备",
        project: "2026届春季校园招聘",
        title: "中车株机 2026 届春季校园招聘正式启动！",
        tags: ["国企", "春招"],
        location: "株洲/北京/上海等",
        deadline: "2026-05-31",
        deadlineStatus: "open",
        statusOptions: ["未投递", "简历初筛", "笔试", "一面中", "Offer"],
        applyUrl: "https://mp.weixin.qq.com/s/MfgA1kAgYLSmqHC5sfUfHg"
    },
    {
        id: 2,
        company: "泰康之家",
        logo: "🏥",
        industry: "医疗健康",
        project: "2026届春季校园招聘",
        title: "泰康之家 2026 届春季校园招聘正式启动！",
        tags: ["世界500强", "全国多地"],
        location: "广州/成都/上海等",
        deadline: "2026-06-30",
        deadlineStatus: "open",
        statusOptions: ["未投递", "简历初筛", "笔试", "一面中", "Offer"],
        applyUrl: "https://mp.weixin.qq.com/s/n98-GtTlcLcOSMm3f_y2aw"
    },
    {
        id: 3,
        company: "金山云",
        logo: "☁️",
        industry: "云计算/互联网",
        project: "2026届春季校园招聘",
        title: "2026 届春招正式启动 | 核心岗位虚位以待",
        tags: ["核心业务", "技术前沿"],
        location: "武汉/北京/深圳等",
        deadline: "2026-05-15",
        deadlineStatus: "open",
        statusOptions: ["未投递", "简历初筛", "笔试", "一面中", "Offer"],
        applyUrl: "https://mp.weixin.qq.com/s/JIKdLpXXQcGw7rNHfxmVnw"
    },
    {
        id: 4,
        company: "中建一局",
        logo: "🏗️",
        industry: "建筑施工",
        project: "2026届春季校园招聘",
        title: "星火闪耀建未来｜中建一局2026春招全面开启",
        tags: ["央企", "平台大"],
        location: "全国各地",
        deadline: "2026-06-15",
        deadlineStatus: "open",
        statusOptions: ["未投递", "简历初筛", "笔试", "一面中", "Offer"],
        applyUrl: "https://mp.weixin.qq.com/s/HdCr77rHNLYzY58r21_yOg"
    },
    {
        id: 5,
        company: "山东核电",
        logo: "⚛️",
        industry: "能源/核电",
        project: "2026届春季校园招聘",
        title: "越山河 赴山核 | 山东核电 2026 届春招",
        tags: ["国企硬核", "高稳定"],
        location: "烟台",
        deadline: "2026-04-30",
        deadlineStatus: "closing",
        statusOptions: ["未投递", "简历初筛", "笔试", "一面中", "Offer"],
        applyUrl: "https://mp.weixin.qq.com/s/ONJz7BxXfivO35j1epIRsw"
    },
    {
        id: 6,
        company: "斯达半导",
        logo: "🔌",
        industry: "集成电路/半导体",
        project: "2026届校园招聘",
        title: "斯达半导 2026 届校园招聘",
        tags: ["硬科技", "芯片"],
        location: "浙江嘉兴",
        deadline: "2026-05-20",
        deadlineStatus: "open",
        statusOptions: ["未投递", "简历初筛", "笔试", "一面中", "Offer"],
        applyUrl: "https://mp.weixin.qq.com/s/yNr82AlspCyGnp2kzbZA-A"
    },
    {
        id: 7,
        company: "韶音科技",
        logo: "🎧",
        industry: "智能穿戴/硬件",
        project: "2026届春季校园招聘",
        title: "韶音科技 2026 届春季校园招聘正式启动！",
        tags: ["快速发展", "创新驱动"],
        location: "深圳",
        deadline: "2026-05-10",
        deadlineStatus: "open",
        statusOptions: ["未投递", "简历初筛", "笔试", "一面中", "Offer"],
        applyUrl: "https://mp.weixin.qq.com/s/XLeGdSVdW6amGUigG6JWJw"
    },
    {
        id: 8,
        company: "峰飞航空",
        logo: "🚁",
        industry: "航空航天/eVTOL",
        project: "2026届校园招聘",
        title: "峰飞航空 2026 校园招聘持续进行！",
        tags: ["eVTOL", "低空经济"],
        location: "苏州 / 深圳",
        deadline: "2026-06-01",
        deadlineStatus: "open",
        statusOptions: ["未投递", "简历初筛", "笔试", "一面中", "Offer"],
        applyUrl: "https://mp.weixin.qq.com/s/CaokaWxc603yAsrOAup7vw"
    }
];

function renderTable(data) {
    const tbody = document.getElementById('jobTableBody');
    tbody.innerHTML = ''; // clear

    data.forEach(job => {
        const tr = document.createElement('tr');

        // Company Cell
        const tdCompany = document.createElement('td');
        tdCompany.innerHTML = `
            <div class="company-cell">
                <div class="company-logo">${job.logo}</div>
                <div class="company-info">
                    <div class="company-name">${job.company}</div>
                    <div class="company-industry">${job.industry}</div>
                </div>
            </div>
        `;

        // Project
        const tdProject = document.createElement('td');
        tdProject.style.fontWeight = '500';
        tdProject.textContent = job.project;

        // Position
        const tdPosition = document.createElement('td');
        let tagsHtml = job.tags.map(t => `<span class="job-tag">${t}</span>`).join('');
        tdPosition.innerHTML = `
            <div class="job-title">${job.title}</div>
            <div class="job-tags">${tagsHtml}</div>
        `;

        // Location
        const tdLocation = document.createElement('td');
        tdLocation.textContent = job.location;

        // Deadline
        const tdDeadline = document.createElement('td');
        const badgeClass = job.deadlineStatus === 'open' ? 'status-open' : 'status-closing';
        const badgeText = job.deadlineStatus === 'open' ? '进行中' : '即将截止';
        tdDeadline.innerHTML = `
            <div style="margin-bottom: 0.25rem;">${job.deadline}</div>
            <span class="status-badge ${badgeClass}">${badgeText}</span>
        `;

        // Status Select
        const tdStatus = document.createElement('td');
        const selectId = `status-${job.id}`;
        // Load saved status from local storage if exists
        let savedStatus = '未投递';
        try {
            const val = localStorage.getItem(selectId);
            if(val) {
                if(val.startsWith('{')) {
                    savedStatus = JSON.parse(val).status;
                } else {
                    savedStatus = val; // handle old format
                }
            }
        } catch(e) {}
        
        let optionsHtml = job.statusOptions.map(s => 
            `<option value="${s}" ${s === savedStatus ? 'selected' : ''}>${s}</option>`
        ).join('');
        
        tdStatus.innerHTML = `
            <select class="select-status" id="${selectId}" onchange="saveStatus('${selectId}', this.value, '${job.company}', '${job.title}')">
                ${optionsHtml}
            </select>
        `;

        // Action
        const tdAction = document.createElement('td');
        tdAction.innerHTML = `
            <button class="btn btn-outline" style="padding: 0.375rem 0.75rem;" onclick="applyJob('${job.applyUrl}')">
                去投递
            </button>
        `;

        tr.appendChild(tdCompany);
        tr.appendChild(tdProject);
        tr.appendChild(tdPosition);
        tr.appendChild(tdLocation);
        tr.appendChild(tdDeadline);
        tr.appendChild(tdStatus);
        tr.appendChild(tdAction);

        tbody.appendChild(tr);
    });
}

// Save application status to localStorage and refresh progress table
window.saveStatus = function(id, value, company, title) {
    if (value === '未投递') {
        localStorage.removeItem(id);
    } else {
        localStorage.setItem(id, JSON.stringify({
            status: value,
            company: company,
            title: title,
            updatedAt: new Date().toLocaleDateString()
        }));
    }
    
    // Refresh progress view if it's currently active
    if (!document.getElementById('progress-view').style.display || document.getElementById('progress-view').style.display !== 'none') {
        renderProgressTable();
    }
};

window.applyJob = function(url) {
    if(url) {
        window.open(url, '_blank');
    } else {
        alert('抱歉，目前该岗位暂无投递链接。');
    }
};

// Render Progress Table
function renderProgressTable() {
    const tbody = document.getElementById('progressTableBody');
    const emptyState = document.getElementById('emptyProgress');
    const tableContainer = tbody.closest('table');
    tbody.innerHTML = '';

    const records = [];
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('status-')) {
            try {
                const data = JSON.parse(localStorage.getItem(key));
                records.push({ id: key, ...data });
            } catch(e) {}
        }
    }

    if (records.length === 0) {
        tableContainer.style.display = 'none';
        emptyState.style.display = 'block';
    } else {
        tableContainer.style.display = 'table';
        emptyState.style.display = 'none';

        records.forEach(record => {
             const tr = document.createElement('tr');
             
             tr.innerHTML = `
                 <td style="font-weight: 600; color: var(--text-main);">${record.company}</td>
                 <td>${record.title}</td>
                 <td>
                     <span class="status-badge" style="background: rgba(79, 70, 229, 0.1); color: var(--primary);">
                         ${record.status}
                     </span>
                 </td>
                 <td style="color: var(--text-muted); font-size: 0.875rem;">${record.updatedAt}</td>
                 <td>
                     <button class="btn btn-text" style="padding: 0; color: #ef4444;" onclick="window.saveStatus('${record.id}', '未投递', '${record.company}', '${record.title}'); renderTable(mockJobs);">
                         删除记录
                     </button>
                 </td>
             `;
             tbody.appendChild(tr);
        });
    }
}

// ---- Referral Logic ---- //
const mockReferrals = [
    { company: "字节跳动", logo: "🎵", industry: "短视频/社交", openJobs: 1542, code: "NTAFWC9", url: "https://jobs.bytedance.com/campus/" },
    { company: "腾讯", logo: "🐧", industry: "社交/游戏", openJobs: 890, code: "扫海报二维码", url: "https://join.qq.com/" },
    { company: "阿里巴巴", logo: "🛒", industry: "电商/云计算", openJobs: 1200, code: "ALI2026", url: "https://campus.alibaba.com/" },
    { company: "美团", logo: "🛵", industry: "本地生活", openJobs: 980, code: "MT9920", url: "https://zhaopin.meituan.com/" },
    { company: "百度", logo: "🐾", industry: "AI/搜索", openJobs: 560, code: "BIDU_HOT", url: "https://talent.baidu.com/" },
    { company: "快手", logo: "📷", industry: "短视频", openJobs: 430, code: "KS55X", url: "https://campus.kuaishou.cn/" },
    { company: "拼多多", logo: "🛍️", industry: "电商", openJobs: 1100, code: "PDD_WIN", url: "https://careers.pinduoduo.com/" },
    { company: "网易", logo: "🐷", industry: "游戏/音乐", openJobs: 320, code: "NETEASE88", url: "https://campus.163.com/" },
    { company: "京东", logo: "🐶", industry: "电商/物流", openJobs: 880, code: "JD360", url: "https://campus.jd.com/" },
    { company: "小米", logo: "📱", industry: "智能硬件", openJobs: 650, code: "MI_FEVER", url: "https://hr.xiaomi.com/" },
    // Page 2
    { company: "大疆", logo: "🛸", industry: "智能空中平台", openJobs: 210, code: "DJI_FLY", url: "https://we.dji.com/" },
    { company: "华为", logo: "🌺", industry: "通信设备", openJobs: 2500, code: "HW_WOLVES", url: "https://career.huawei.com/" },
    { company: "小红书", logo: "📕", industry: "社交/内容", openJobs: 300, code: "RED777", url: "https://job.xiaohongshu.com/" },
    { company: "Bilibili", logo: "📺", industry: "视频/二次元", openJobs: 180, code: "BILI2233", url: "https://jobs.bilibili.com/" },
    { company: "滴滴", logo: "🚗", industry: "出行", openJobs: 150, code: "DIDI_GO", url: "https://campus.didiglobal.com/" },
    { company: "米哈游", logo: "🎮", industry: "游戏", openJobs: 280, code: "MIHOYO_GEN", url: "https://jobs.mihoyo.com/" },
    { company: "携程", logo: "🐬", industry: "OTA在线旅游", openJobs: 220, code: "CTRIP_TR", url: "https://campus.ctrip.com/" },
    { company: "联想", logo: "💻", industry: "PC/智能设备", openJobs: 500, code: "LENOVO_NOW", url: "https://talent.lenovo.com/" },
    { company: "商汤科技", logo: "🧠", industry: "人工智能", openJobs: 120, code: "SENSE_AI", url: "https://hr.sensetime.com/" },
    { company: "得物", logo: "👟", industry: "潮流电商", openJobs: 200, code: "POIZON100", url: "https://jobs.dewu.com/" },
    // Page 3
    { company: "蔚来", logo: "🚙", industry: "新能源汽车", openJobs: 300, code: "NIO_BLUE", url: "https://nio.com/careers" },
    { company: "理想", logo: "🚙", industry: "新能源汽车", openJobs: 280, code: "LI_AUTO", url: "https://li.com/about/join" },
    { company: "小鹏", logo: "🚙", industry: "新能源汽车", openJobs: 250, code: "XPENG_FLY", url: "https://xiaopeng.com/careers" },
    { company: "蚂蚁集团", logo: "🐜", industry: "金融科技", openJobs: 600, code: "ANT_TECH", url: "https://campus.antgroup.com/" },
    { company: "SHEIN", logo: "👗", industry: "跨境电商", openJobs: 400, code: "SHEIN_GLO", url: "https://careers.shein.com/" },
    { company: "Shopee", logo: "🛍️", industry: "海外电商", openJobs: 150, code: "SHOPEE_SALE", url: "https://careers.shopee.cn/" },
    { company: "顺丰", logo: "📦", industry: "物流", openJobs: 800, code: "SF_EXPRESS", url: "https://campus.sf-express.com/" },
    { company: "莉莉丝", logo: "🧙‍♂️", industry: "游戏", openJobs: 90, code: "LILITH_GAME", url: "https://lilithgames.com/careers" },
    { company: "科大讯飞", logo: "🎙️", industry: "人工智能", openJobs: 300, code: "IFLY_VOICE", url: "https://campus.iflytek.com/" },
    { company: "猿辅导", logo: "🐒", industry: "教育科技", openJobs: 120, code: "YUAN_EDU", url: "https://campus.yuanfudao.com/" }
];

let currentReferralPage = 1;

window.copyReferralCode = function(code) {
    if(code.includes('二维码') || code.includes('海报')) {
        alert("该企业使用海报二维码内推，请点击【一键内推】前往查看对应帖子或推文。");
        return;
    }
    navigator.clipboard.writeText(code).then(() => {
        alert("✨ 内推码 " + code + " 已成功复制到剪贴板！去投递时记得填写哦~");
    }).catch(err => {
        alert("复制失败，请手动记录：" + code);
    });
};

function renderReferralTable(page = 1) {
    currentReferralPage = page;
    const tbody = document.getElementById('referralTableBody');
    const paginationContainer = document.getElementById('referralPagination');
    if(!tbody || !paginationContainer) return;
    
    tbody.innerHTML = '';
    
    const itemsPerPage = 10;
    const totalPages = Math.ceil(mockReferrals.length / itemsPerPage);
    const startIndex = (page - 1) * itemsPerPage;
    const currentData = mockReferrals.slice(startIndex, startIndex + itemsPerPage);

    currentData.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="company-cell">
                    <div class="company-logo">${item.logo}</div>
                    <div class="company-info">
                        <div class="company-name" style="font-size: 1.125rem;">${item.company}</div>
                        <div class="company-industry">${item.industry}</div>
                    </div>
                </div>
            </td>
            <td>
                <span style="font-weight: 600; font-size: 1.125rem; color: var(--text-main);">${item.openJobs}</span> 
                <span style="color: var(--text-muted); font-size: 0.875rem;">个岗位</span>
            </td>
            <td>
                <div style="background: #f1f5f9; padding: 0.25rem 0.5rem; border-radius: var(--radius-md); display: inline-block; font-family: monospace; font-weight: 600; color: var(--primary);">
                    ${item.code}
                </div>
            </td>
            <td>
                <span class="status-badge status-open">火热内推中</span>
            </td>
            <td>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="btn btn-outline" style="padding: 0.375rem 0.75rem;" onclick="copyReferralCode('${item.code}')">复制内推码</button>
                    <button class="btn btn-primary" style="padding: 0.375rem 0.75rem;" onclick="applyJob('${item.url}')">一键内推</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Render Pagination
    paginationContainer.innerHTML = '';
    for(let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.className = 'pagination-btn' + (i === page ? ' active' : '');
        btn.textContent = i;
        btn.onclick = () => renderReferralTable(i);
        paginationContainer.appendChild(btn);
    }
}

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial Home Render
    if (window.mockJobs) {
      renderTable(mockJobs);
    }
    
    // 2. Search logic
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');

    if(searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            const term = searchInput.value.toLowerCase();
            const filtered = mockJobs.filter(j => 
                j.company.toLowerCase().includes(term) || 
                j.title.toLowerCase().includes(term) ||
                j.location.toLowerCase().includes(term)
            );
            renderTable(filtered);
        });

        searchInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }

    // 3. Navigation Logic
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            if(!targetId) return;

            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Toggle views
            document.querySelectorAll('.view-section').forEach(view => {
                view.style.display = 'none';
            });
            
            const targetView = document.getElementById(targetId);
            if(targetView) {
                targetView.style.display = 'block';
                if(targetId === 'progress-view') {
                    renderProgressTable();
                } else if(targetId === 'home-view') {
                    renderTable(mockJobs);
                } else if(targetId === 'referral-view') {
                    renderReferralTable(currentReferralPage);
                }
            } else {
                alert("即将上线，敬请期待！");
                // revert to home
                document.querySelector('[data-target="home-view"]').click();
            }
        });
    });

    // 4. Modal Logic
    const modal = document.getElementById('loginModal');
    const loginBtn = document.getElementById('loginBtn');
    const closeBtn = document.getElementById('closeModal');

    if(loginBtn) {
        loginBtn.onclick = () => modal.style.display = "flex";
    }
    if(closeBtn) {
        closeBtn.onclick = () => modal.style.display = "none";
    }
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
});
