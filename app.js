document.addEventListener('DOMContentLoaded', () => {
    const mainContent = document.getElementById('main-content');
    const navLinks = document.querySelectorAll('.nav-link');
    const logo = document.getElementById('nav-logo');
    const themeToggle = document.getElementById('theme-toggle');
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');

    // Theme Logic
    const initTheme = () => {
        const savedTheme = localStorage.getItem('theme') || 'dark';
        if (savedTheme === 'light') {
            document.body.classList.add('light-mode');
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        }
    };

    const toggleTheme = () => {
        const isLight = document.body.classList.toggle('light-mode');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');

        if (isLight) {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        } else {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        }
    };

    themeToggle.addEventListener('click', toggleTheme);
    initTheme();

    // Simple Route State
    let activePage = 'home';

    // Router Logic
    const router = (page) => {
        activePage = page;

        // Update Nav UI
        navLinks.forEach(link => {
            if (link.dataset.page === page) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Render Page
        renderPage(page);
        window.scrollTo(0, 0);
    };

    // Page Renderers
    const renderPage = (page) => {
        switch (page) {
            case 'home':
                renderHome();
                break;
            case 'jobs':
                renderJobs();
                break;
            case 'prep':
                renderPrep();
                break;
            case 'companies':
                renderCompanies();
                break;
            case 'dsa':
                renderDSA();
                break;
            default:
                renderHome();
        }
    };

    const renderHome = () => {
        mainContent.innerHTML = `
            <section class="hero">
                <div class="hero-bg"></div>
                <div class="hero-content container">
                    <div class="hero-text">
                        <h1>Unlock Your Potential with LMT</h1>
                        <p>The all-in-one platform to find your dream job and master the skills to get it. From DSA to HR interviews, we've got you covered.</p>
                        <div class="nav-actions" style="justify-content: flex-start; margin-bottom: 2rem;">
                            <button class="btn btn-primary" onclick="window.router('jobs')">Explore Jobs</button>
                            <button class="btn btn-outline" onclick="window.router('dsa')">Start Prep</button>
                        </div>
                    </div>
                    <div class="hero-image">
                        <img src="hero.png" alt="LMT Illustration">
                    </div>
                </div>
            </section>

            <section class="container" style="padding: 4rem 0;">
                <div class="section-header">
                    <h2>Everything You Need to Succeed</h2>
                    <p>Focused tracks for every stage of your job hunt</p>
                </div>
                <div class="grid grid-4">
                    <div class="card">
                        <h3>Job Board</h3>
                        <p>Curated listings from top tech companies across the globe.</p>
                    </div>
                    <div class="card">
                        <h3>DSA Sheet</h3>
                        <p>Topic-wise problems handpicked for interview success.</p>
                    </div>
                    <div class="card">
                        <h3>Company Tracks</h3>
                        <p>Step-by-step guides for Google, Amazon, TCS and more.</p>
                    </div>
                    <div class="card">
                        <h3>Mock Tests</h3>
                        <p>Practice with real-world exam patterns and timing.</p>
                    </div>
                </div>
            </section>
        `;
    };

    const renderJobs = () => {
        mainContent.innerHTML = `
            <div class="container" style="padding-top: 2rem;">
                <div class="section-header">
                    <h2>Available Opportunities</h2>
                    <p>Find the role that fits your passion and skills</p>
                </div>
                <div class="search-bar">
                    <input type="text" placeholder="Search for jobs, companies or skills...">
                    <button class="btn btn-primary">Search</button>
                </div>
                <div class="grid grid-3">
                    ${DATA.jobs.map(job => `
                        <div class="card job-card">
                            <div class="job-header">
                                <div class="company-logo">${job.logo}</div>
                                <span class="tag">${job.type}</span>
                            </div>
                            <div>
                                <h3>${job.title}</h3>
                                <p style="color: var(--text-secondary)">${job.company}</p>
                            </div>
                            <p style="font-size: 0.9rem; color: var(--text-muted)">${job.location} • ${job.salary}</p>
                            <div class="job-tags">
                                ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                            </div>
                            <button class="btn btn-outline" style="width: 100%; margin-top: 1rem;">Apply Now</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    };

    const renderPrep = () => {
        mainContent.innerHTML = `
            <div class="container" style="padding-top: 2rem;">
                <div class="section-header">
                    <h2>Preparation Hub</h2>
                    <p>Systematic notes and practice problems for every round</p>
                </div>
                <div class="grid grid-2" style="grid-template-columns: repeat(2, 1fr)">
                    ${DATA.prepCategories.map(cat => `
                        <div class="card">
                            <h3>${cat.title}</h3>
                            <p style="margin-bottom: 1.5rem; color: var(--text-secondary)">${cat.description}</p>
                            <div class="job-tags" style="margin-bottom: 1.5rem">
                                ${cat.topics.map(topic => `<span class="tag" style="background: var(--primary-light); color: white;">${topic}</span>`).join('')}
                            </div>
                            <button class="btn btn-primary" onclick="window.viewNotes('${cat.id}')">View Notes & Practice</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    };

    const renderNotes = (catId) => {
        const cat = DATA.prepCategories.find(c => c.id === catId);
        mainContent.innerHTML = `
            <div class="container" style="padding-top: 2rem;">
                <div class="section-header" style="text-align: left;">
                    <button class="btn btn-outline" onclick="window.router('prep')" style="margin-bottom: 2rem;">← Back to Hub</button>
                    <h2>${cat.title} Preparation</h2>
                    <p>${cat.description}</p>
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 3rem;">
                    <div class="card" style="height: fit-content;">
                        <h4 style="margin-bottom: 1rem;">Topics</h4>
                        <ul style="display: flex; flex-direction: column; gap: 0.75rem;">
                            ${cat.topics.map(topic => `
                                <li><a href="#" style="color: var(--primary)">• ${topic}</a></li>
                            `).join('')}
                        </ul>
                    </div>
                    <div>
                        <div class="card" style="margin-bottom: 2rem;">
                            <h3>Quick Revision Notes</h3>
                            <p style="margin-top: 1rem; color: var(--text-secondary)">
                                This section contains curated notes for ${cat.title}. 
                                Master the fundamentals, common patterns, and frequently asked questions.
                            </p>
                            <div style="margin-top: 1.5rem; padding: 1.5rem; background: var(--surface-light); border-radius: 12px;">
                                <h4 style="color: var(--accent)">Key Concepts:</h4>
                                <ul style="margin-top: 0.5rem; list-style: disc; padding-left: 1.5rem; color: var(--text-primary)">
                                    <li>Fundamental definitions and principles</li>
                                    <li>High-frequency interview patterns</li>
                                    <li>Common pitfalls and how to avoid them</li>
                                    <li>Optimization techniques</li>
                                </ul>
                            </div>
                        </div>
                        <div class="card">
                            <h3>Practice Problems</h3>
                            <p style="margin-top: 1rem; color: var(--text-secondary)">Solve high-quality problems to test your understanding.</p>
                            <button class="btn btn-primary" style="margin-top: 1rem;">Go to Practice Dashboard</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    };

    const renderCompanies = () => {
        mainContent.innerHTML = `
            <div class="container" style="padding-top: 2rem;">
                <div class="section-header">
                    <h2>Company Hiring Insights</h2>
                    <p>Deep dive into the recruitment processes of top employers</p>
                </div>
                <div class="grid grid-1">
                    ${DATA.companies.map(company => `
                        <div class="card" style="display: flex; gap: 2rem; align-items: flex-start; margin-bottom: 1rem;">
                            <div style="flex: 1">
                                <h3 style="font-size: 1.5rem; color: var(--primary);">${company.name}</h3>
                                <div style="margin-top: 1rem; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                                    <div>
                                        <h4 style="font-size: 1rem; margin-bottom: 0.5rem;">Selection Process</h4>
                                        <p style="font-size: 0.9rem; color: var(--text-secondary)">${company.process}</p>
                                    </div>
                                    <div>
                                        <h4 style="font-size: 1rem; margin-bottom: 0.5rem;">Difficulty & Rounds</h4>
                                        <p style="font-size: 0.9rem; color: var(--text-secondary)">${company.rounds} Rounds total</p>
                                    </div>
                                    <div>
                                        <h4 style="font-size: 1rem; margin-bottom: 0.5rem;">Syllabus</h4>
                                        <p style="font-size: 0.9rem; color: var(--text-secondary)">${company.syllabus}</p>
                                    </div>
                                    <div>
                                        <h4 style="font-size: 1rem; margin-bottom: 0.5rem;">Eligibility</h4>
                                        <p style="font-size: 0.9rem; color: var(--text-secondary)">${company.eligibility}</p>
                                    </div>
                                </div>
                            </div>
                            <button class="btn btn-outline">View Details</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    };

    const renderDSA = () => {
        mainContent.innerHTML = `
            <div class="container" style="padding-top: 2rem;">
                <div class="section-header">
                    <h2>DSA Sheet</h2>
                    <p>Daily targets to master Data Structures and Algorithms</p>
                </div>
                <div class="dsa-table-container">
                    <table class="dsa-table">
                        <thead>
                            <tr>
                                <th>Topic</th>
                                <th>Problem</th>
                                <th>Difficulty</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${DATA.dsaSheet.map(item => `
                                <tr>
                                    <td style="font-weight: 500">${item.topic}</td>
                                    <td>${item.question}</td>
                                    <td>
                                        <span class="status-tag status-${item.difficulty.toLowerCase()}">${item.difficulty}</span>
                                    </td>
                                    <td>
                                        <input type="checkbox"> Done
                                    </td>
                                    <td>
                                        <a href="${item.link}" style="color: var(--primary)">Solve</a>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    };

    // Event Listeners
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            router(link.dataset.page);
        });
    });

    logo.addEventListener('click', (e) => {
        e.preventDefault();
        router('home');
    });

    // Global router exposure
    window.router = router;
    window.viewNotes = renderNotes;

    // Initial Load
    router('home');
});
