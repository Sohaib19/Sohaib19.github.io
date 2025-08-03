// Resume data for PDF generation
const resumeData = {
    personal: {
        name: "Syed Sohaib Musharaf",
        title: "Computer Science Graduate & Software Developer",
        location: "Moin Bagh, Hyderabad",
        email: "sohaibsyed756@gmail.com",
        phone: "6302508796",
        website: "mywebsite.com",
        github: "Sohaib19",
        linkedin: "https://www.linkedin.com/in/syed-sohaib-905859205"
    },
    profile_summary: "A highly motivated and detail-oriented Computer Science Engineering graduate seeking an entry-level position to utilize my programming skills and knowledge in developing innovative solutions. Passionate about learning new technologies and applying them to solve real-world problems.",
    education: [
        {
            degree: "Bachelor of Engineering in Computer Science",
            institution: "ISL Engineering College, Hyderabad",
            period: "2020 – 2024",
            gpa: "7.7"
        },
        {
            degree: "Intermediate (Mathematics, Physics & Chemistry)",
            institution: "Success Junior College, Hyderabad",
            period: "2018 – 2020",
            gpa: "8.0"
        },
        {
            degree: "10th (State Board of Secondary Education)",
            institution: "New Modern High School, Hyderabad",
            period: "2005 – 2018",
            gpa: "7.5"
        }
    ],
    skills: {
        programming_languages: ["Python", "C", "Java"],
        web_technologies: ["HTML", "CSS", "Streamlit", "LaTeX/Overleaf"],
        database_management: ["SQL", "MongoDB"],
        general_applications: ["Microsoft Excel", "Word", "PowerPoint"],
        languages: ["English (IELTS 7 Bands)", "Hindi", "Urdu"]
    },
    internships: [
        {
            title: "Artificial Intelligence and Large Language Model (AI & LLM)",
            company: "National Small Industries Corporation (NSIC)",
            period: "July 2025 – Aug 2025",
            description: "Worked with data sets for text classification, summarization, and chat bot development. Developed prompt engineering strategies to optimize model outputs for various NLP tasks. Collaborated with research and engineering teams to deploy models using Hugging Face Transformers and PyTorch."
        },
        {
            title: "Google AI-ML Virtual Internship",
            company: "All India Council For Technical Education (AICTE)",
            period: "Jan 2024 – March 2024",
            description: "Gained hands-on exposure to foundational concepts in Artificial Intelligence and Machine Learning. Completed guided projects involving supervised learning, model evaluation, and responsible AI practices. Explored key tools and platforms like TensorFlow and Google Cloud AI."
        },
        {
            title: "Fortinet Network Security Associate Virtual Internship",
            company: "All India Council For Technical Education (AICTE)",
            period: "Sept 2023 – Dec 2023",
            description: "Understood fundamental cyber security principles including firewalls, VPNs, and network attack prevention. Gained knowledge of Fortinet's FortiGate security solutions and network protection strategies. Completed virtual labs covering threat detection and incident response."
        },
        {
            title: "AWS Data Analytics Virtual Internship",
            company: "All India Council For Technical Education (AICTE)",
            period: "May 2023 – June 2023",
            description: "Learned about data analytics services including Amazon Redshift, AWS Glue, and Amazon Quick Sight. Built scalable data pipelines and practiced querying large datasets using AWS tools. Applied analytics workflows to derive business insights from structured and unstructured data."
        },
        {
            title: "AWS AI-ML Virtual Internship",
            company: "All India Council For Technical Education (AICTE)",
            period: "Dec 2022 – Feb 2023",
            description: "Explored AWS AI/ML services such as SageMaker, Recognition, and Lex. Developed and deployed ML models for real-world scenarios, including classification and image recognition. Understood ML Ops principles and the integration of AI into cloud-based applications."
        },
        {
            title: "Celonis Process Mining Virtual Internship",
            company: "All India Council For Technical Education (AICTE)",
            period: "July 2022 – Sept 2022",
            description: "Introduced to the fundamentals of process mining and execution management systems (EMS). Worked on analyzing event logs to identify inefficiencies and optimize business workflows. Explored how Celonis' platform enables automation and data-driven decision-making."
        }
    ],
    projects: [
        {
            title: "A Comprehensive Multiple Disease Forecasting Using Machine Learning Algorithms and Streamlit Interface",
            type: "Major Project",
            description: "Developed a robust web-based application to predict multiple diseases using advanced machine learning algorithms and an intuitive Streamlit interface. The project focused on early detection and proactive healthcare management by leveraging patient data from Electronic Health Records (EHRs). Successfully predicted multiple diseases with high accuracy, supporting early detection and timely intervention.",
            tools: ["Python", "Jupyter Notebook", "Google Colab", "Scikit-learn", "Pandas", "NumPy", "Streamlit", "MongoDB"]
        },
        {
            title: "Heart Disease Prediction Using Machine Learning",
            type: "Mini Project",
            description: "Developed a machine learning-based system to predict the likelihood of heart disease based on patient health data such as age, cholesterol, blood pressure, chest pain type, and more. Implemented and compared multiple ML algorithms including Logistic Regression, Decision Tree, Random Forest, and K-Nearest Neighbors.",
            tools: ["Python", "Jupyter Notebook", "Google Colab", "Scikit-learn", "Pandas", "NumPy"]
        }
    ],
    publications: [
        {
            title: "A Comprehensive Multiple Disease Forecasting Using Machine Learning Algorithms and Streamlit Interface",
            authors: ["Adnan Khalid Baleshram", "Syed Sohaib Musharaf", "Mohammed Ahmed"],
            date: "May 2024",
            journal: "IJARESM"
        }
    ],
    future_goals: "To build a successful career in software development, contributing to innovative projects and gaining expertise in emerging technologies. I aim to leverage my skills in programming and problem-solving to develop efficient and impactful software solutions.",
    hobbies: ["Cricket", "Chess"]
};

// DOM Elements
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const downloadBtn = document.getElementById('downloadResume');

// Mobile Navigation Toggle
if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) {
            navMenu.classList.remove('active');
        }
        if (navToggle) {
            navToggle.classList.remove('active');
        }
    });
});

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');

            if (targetId && targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const navHeight = 70;
                    const targetPosition = targetSection.offsetTop - navHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Active Navigation Link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// PDF Download Functionality
function downloadResumePDF() {
    if (typeof window.jsPDF === 'undefined') {
        // Fallback: create a simple text file with resume content
        const resumeText = createResumeText();
        const blob = new Blob([resumeText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = 'Syed_Sohaib_Musharaf_Resume.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        return;
    }

    const { jsPDF } = window.jsPDF;
    const doc = new jsPDF();

    // Set font
    doc.setFont('helvetica', 'normal');

    let yPosition = 20;
    const lineHeight = 7;
    const pageHeight = doc.internal.pageSize.height;
    const margin = 20;

    // Helper function to add text with line breaks
    function addText(text, fontSize = 10, style = 'normal', color = [0, 0, 0]) {
        doc.setFontSize(fontSize);
        doc.setFont('helvetica', style);
        doc.setTextColor(color[0], color[1], color[2]);

        const splitText = doc.splitTextToSize(text, 170);

        // Check if we need a new page
        if (yPosition + (splitText.length * lineHeight) > pageHeight - margin) {
            doc.addPage();
            yPosition = 20;
        }

        doc.text(splitText, 20, yPosition);
        yPosition += splitText.length * lineHeight + 5;
    }

    // Add content
    addText(resumeData.personal.name, 20, 'bold', [0, 100, 200]);
    addText(resumeData.personal.title, 14, 'normal', [100, 100, 100]);
    addText(`Email: ${resumeData.personal.email}`, 10);
    addText(`Phone: ${resumeData.personal.phone}`, 10);
    addText(`Location: ${resumeData.personal.location}`, 10);
    addText(`LinkedIn: ${resumeData.personal.linkedin}`, 10);
    addText(`GitHub: ${resumeData.personal.github}`, 10);

    yPosition += 10;
    addText('PROFILE SUMMARY', 14, 'bold', [0, 100, 200]);
    addText(resumeData.profile_summary, 10);

    yPosition += 10;
    addText('EDUCATION', 14, 'bold', [0, 100, 200]);
    resumeData.education.forEach(edu => {
        addText(edu.degree, 12, 'bold');
        addText(`${edu.institution} | ${edu.period} | GPA: ${edu.gpa}`, 10);
        yPosition += 5;
    });

    yPosition += 10;
    addText('TECHNICAL SKILLS', 14, 'bold', [0, 100, 200]);
    addText(`Programming Languages: ${resumeData.skills.programming_languages.join(', ')}`, 10);
    addText(`Web Technologies: ${resumeData.skills.web_technologies.join(', ')}`, 10);
    addText(`Database Management: ${resumeData.skills.database_management.join(', ')}`, 10);
    addText(`Applications: ${resumeData.skills.general_applications.join(', ')}`, 10);
    addText(`Languages: ${resumeData.skills.languages.join(', ')}`, 10);

    yPosition += 10;
    addText('INTERNSHIPS & EXPERIENCE', 14, 'bold', [0, 100, 200]);
    resumeData.internships.forEach(internship => {
        addText(internship.title, 12, 'bold');
        addText(`${internship.company} | ${internship.period}`, 10, 'normal', [100, 100, 100]);
        addText(internship.description, 10);
        yPosition += 5;
    });

    yPosition += 10;
    addText('PROJECTS', 14, 'bold', [0, 100, 200]);
    resumeData.projects.forEach(project => {
        addText(`${project.title} (${project.type})`, 12, 'bold');
        addText(project.description, 10);
        addText(`Tools: ${project.tools.join(', ')}`, 10, 'normal', [100, 100, 100]);
        yPosition += 5;
    });

    yPosition += 10;
    addText('PUBLICATIONS', 14, 'bold', [0, 100, 200]);
    resumeData.publications.forEach(pub => {
        addText(pub.title, 12, 'bold');
        addText(`Authors: ${pub.authors.join(', ')}`, 10);
        addText(`${pub.journal} | ${pub.date}`, 10, 'normal', [100, 100, 100]);
    });

    // Save the PDF
    doc.save('Syed_Sohaib_Musharaf_Resume.pdf');
}

function createResumeText() {
    let text = `${resumeData.personal.name}\n`;
    text += `${resumeData.personal.title}\n\n`;
    text += `Contact Information:\n`;
    text += `Email: ${resumeData.personal.email}\n`;
    text += `Phone: ${resumeData.personal.phone}\n`;
    text += `Location: ${resumeData.personal.location}\n`;
    text += `LinkedIn: ${resumeData.personal.linkedin}\n`;
    text += `GitHub: ${resumeData.personal.github}\n\n`;

    text += `PROFILE SUMMARY\n`;
    text += `${resumeData.profile_summary}\n\n`;

    text += `EDUCATION\n`;
    resumeData.education.forEach(edu => {
        text += `${edu.degree}\n`;
        text += `${edu.institution} | ${edu.period} | GPA: ${edu.gpa}\n\n`;
    });

    text += `TECHNICAL SKILLS\n`;
    text += `Programming Languages: ${resumeData.skills.programming_languages.join(', ')}\n`;
    text += `Web Technologies: ${resumeData.skills.web_technologies.join(', ')}\n`;
    text += `Database Management: ${resumeData.skills.database_management.join(', ')}\n`;
    text += `Applications: ${resumeData.skills.general_applications.join(', ')}\n`;
    text += `Languages: ${resumeData.skills.languages.join(', ')}\n\n`;

    text += `INTERNSHIPS & EXPERIENCE\n`;
    resumeData.internships.forEach(internship => {
        text += `${internship.title}\n`;
        text += `${internship.company} | ${internship.period}\n`;
        text += `${internship.description}\n\n`;
    });

    text += `PROJECTS\n`;
    resumeData.projects.forEach(project => {
        text += `${project.title} (${project.type})\n`;
        text += `${project.description}\n`;
        text += `Tools: ${project.tools.join(', ')}\n\n`;
    });

    text += `PUBLICATIONS\n`;
    resumeData.publications.forEach(pub => {
        text += `${pub.title}\n`;
        text += `Authors: ${pub.authors.join(', ')}\n`;
        text += `${pub.journal} | ${pub.date}\n\n`;
    });

    text += `FUTURE GOALS\n`;
    text += `${resumeData.future_goals}\n\n`;

    text += `HOBBIES\n`;
    text += `${resumeData.hobbies.join(', ')}\n`;

    return text;
}

// Particle Animation
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 4 + 1;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const duration = Math.random() * 3 + 2;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${Math.random() * 2}s`;

        particlesContainer.appendChild(particle);

        // Remove and recreate particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
            if (Math.random() > 0.5) {
                setTimeout(() => createSingleParticle(), Math.random() * 2000);
            }
        }, (duration + 2) * 1000);
    }
}

function createSingleParticle() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particle = document.createElement('div');
    particle.className = 'particle';

    const size = Math.random() * 4 + 1;
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    const duration = Math.random() * 3 + 2;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.animationDuration = `${duration}s`;

    particlesContainer.appendChild(particle);

    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, (duration + 1) * 1000);
}

// Contact Form
function initContactForm() {
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');

            // Simple form validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields');
                return;
            }

            // For demo purposes, just show success message
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initSmoothScrolling();
    initContactForm();
    createParticles();

    // Add download functionality
    if (downloadBtn) {
        downloadBtn.addEventListener('click', downloadResumePDF);
    }

    // Update active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);

    // Initial call to set active nav link
    updateActiveNavLink();

    // Handle window resize for particles
    window.addEventListener('resize', () => {
        setTimeout(createParticles, 500);
    });
});

// Add some interactive effects
document.addEventListener('mousemove', (e) => {
    const cursor = document.querySelector('.cursor');
    if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    }
});