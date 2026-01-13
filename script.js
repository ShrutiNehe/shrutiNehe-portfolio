document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});

const footer = document.querySelector(".footer p");
const year = new Date().getFullYear();
footer.innerHTML = `© ${year} Shruti Nehe | All Rights Reserved`;
function openProject(page) {
    window.location.href = page;
}

function openProject(url) {
    window.location.href = url;
}


const skills = document.querySelectorAll('#skills .skills-minimal span');
skills.forEach(skill => {
    skill.addEventListener('mouseenter', () => {
        skill.style.transform = 'scale(1.1)';
        skill.style.transition = 'transform 0.3s';
    });
    skill.addEventListener('mouseleave', () => {
        skill.style.transform = 'scale(1)';
    });
});


const projects = document.querySelectorAll('.project-item');
projects.forEach(project => {
    project.addEventListener('mouseenter', () => {
        project.style.transform = 'translateY(-5px)';
        project.style.boxShadow = '0 12px 28px rgba(0,0,0,0.12)';
        project.style.transition = 'all 0.3s ease';
    });
    project.addEventListener('mouseleave', () => {
        project.style.transform = 'translateY(0)';
        project.style.boxShadow = '0 8px 20px rgba(0,0,0,0.08)';
    });
});


const backToTop = document.createElement('button');
backToTop.textContent = '↑';
backToTop.style.position = 'fixed';
backToTop.style.bottom = '30px';
backToTop.style.right = '30px';
backToTop.style.padding = '0.6rem 1rem';
backToTop.style.fontSize = '1.2rem';
backToTop.style.backgroundColor = '#1e3a8a';
backToTop.style.color = '#fff';
backToTop.style.border = 'none';
backToTop.style.borderRadius = '6px';
backToTop.style.cursor = 'pointer';
backToTop.style.display = 'none';
backToTop.style.zIndex = '999';
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTop.style.display = 'block';
    } else {
        backToTop.style.display = 'none';
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


const headerText = "Hi! I’m a Data Analyst who thinks like a Developer.";
const headerElement = document.querySelector(".header p");
let i = 0;

function typeWriter() {
    if (headerElement && i < headerText.length) {
        headerElement.innerHTML += headerText.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}


function openProject(url) {
    if (url) {
        window.open(url, '_blank');
    } else {
        console.error("URL not found");
    }
}