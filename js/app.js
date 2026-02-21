document.addEventListener('DOMContentLoaded', async () => {

    // 1. Fetch JSON Data
    try {
        const response = await fetch('data.json');
        if (!response.ok) throw new Error('Failed to fetch data');
        const data = await response.json();

        populateDOM(data);
        initAnimations();

    } catch (error) {
        console.error("Error loading portfolio data:", error);
        document.getElementById('name').textContent = "Error loading user data.";
    }

});

function populateDOM(data) {
    // --- Hero Section ---
    document.getElementById('name').innerHTML = data.personal_info.name;
    document.getElementById('title').textContent = data.personal_info.title;

    // Set Images for Flip Card
    const frontImg = document.querySelector('.flip-card-front img');
    const backImg = document.querySelector('.flip-card-back img');
    if (frontImg) frontImg.src = data.personal_info.hero_image;
    if (backImg) backImg.src = data.personal_info.real_profile_image;

    // Contact Chips
    const contactContainer = document.getElementById('contact-info');
    if (data.personal_info.contact.email) {
        const a = document.createElement('a');
        a.className = 'chip';
        a.href = `mailto:${data.personal_info.contact.email}`;
        a.textContent = '✉️ Email';
        contactContainer.appendChild(a);
    }
    if (data.personal_info.contact.phone) {
        const span = document.createElement('span');
        span.className = 'chip';
        span.textContent = `📱 ${data.personal_info.contact.phone}`;
        contactContainer.appendChild(span);
    }
    if (data.personal_info.contact.linkedin) {
        const span = document.createElement('span');
        span.className = 'chip';
        span.textContent = `🔗 ${data.personal_info.contact.linkedin}`;
        contactContainer.appendChild(span);
    }

    // Summary
    document.getElementById('summary').textContent = data.summary;

    // --- Experience Section ---
    const expList = document.getElementById('experience-list');
    data.experience.forEach(exp => {
        const item = document.createElement('div');
        item.className = 'timeline-item';

        const bulletsHTML = exp.bullets.map(b => `<li>${b}</li>`).join('');

        item.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <h4>${exp.role}</h4>
                <div class="company">${exp.company} &mdash; ${exp.location}</div>
                <div class="duration">${exp.duration}</div>
                <ul>${bulletsHTML}</ul>
            </div>
        `;
        expList.appendChild(item);
    });

    // --- Skills Section ---
    const skillsList = document.getElementById('skills-list');
    data.skills.forEach(skill => {
        const span = document.createElement('span');
        span.className = 'skill-tag';
        span.textContent = skill;
        skillsList.appendChild(span);
    });

    // --- Education Section ---
    const eduList = document.getElementById('education-list');
    data.education.forEach(edu => {
        const div = document.createElement('div');
        div.className = 'education-item';
        div.innerHTML = `
            <div class="edu-header">
                <img src="${edu.logo_url}" alt="${edu.institution} Logo" class="edu-logo" onerror="this.style.display='none'">
                <div>
                    <h4>${edu.degree}</h4>
                    <div class="institution">${edu.institution}</div>
                </div>
            </div>
            <span class="year">${edu.year}</span>
        `;
        eduList.appendChild(div);
    });

    // --- Certs & Pubs ---
    const certsList = document.getElementById('certs-list');
    data.certifications.forEach(cert => {
        const div = document.createElement('div');
        div.className = 'cert-item';
        div.innerHTML = `<p>🏆 ${cert}</p>`;
        certsList.appendChild(div);
    });
    data.publications.forEach(pub => {
        const div = document.createElement('div');
        div.className = 'cert-item';
        div.innerHTML = `<p>📄 ${pub}</p>`;
        certsList.appendChild(div);
    });

    // Inject chevron icons into headers and attach click events for accordion
    document.querySelectorAll('.portfolio-section').forEach(section => {
        const header = section.querySelector('.panel-header');

        // Add chevron to header
        const chevron = document.createElement('span');
        chevron.className = 'chevron';
        chevron.innerHTML = '&#9660;'; // Down arrow
        header.appendChild(chevron);

        header.addEventListener('click', (e) => {
            const isExpanded = section.classList.contains('expanded');

            // Optional: Close others
            // document.querySelectorAll('.portfolio-section').forEach(s => s.classList.remove('expanded'));

            // Toggle Logic
            if (isExpanded) {
                section.classList.remove('expanded');
            } else {
                section.classList.add('expanded');
            }
        });
    });
}

function initAnimations() {
    // Setup Intersection Observer for smooth reveal animations on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all panels and hero image
    document.querySelectorAll('.glass-panel, .hero-image-container').forEach(el => {
        observer.observe(el);
    });

    // --- Hero Flip Logic ---
    const flipCard = document.getElementById('hero-flip');
    if (flipCard) {
        flipCard.addEventListener('dblclick', () => {
            flipCard.classList.toggle('flipped');
        });
    }
}
