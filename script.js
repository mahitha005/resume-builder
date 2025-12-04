// Data arrays for dynamic "add one more"
let skills = [];
let educations = [];
let experiences = [];
let projects = [];
let achievements = [];
let positions = [];

/* ---------- ADD FUNCTIONS ---------- */

function addSkill() {
    const input = document.getElementById("skillInput");
    const value = input.value.trim();
    if (!value) {
        alert("Please enter a skill before adding.");
        return;
    }
    skills.push(value);
    input.value = "";
    renderMiniList("skillListForm", skills.map(s => ({ heading: s, details: "" })));
}

function addEducation() {
    const heading = document.getElementById("eduHeadingInput").value.trim();
    const details = document.getElementById("eduDetailsInput").value.trim();

    if (!heading) {
        alert("Please enter a heading for education.");
        return;
    }

    educations.push({ heading, details });
    document.getElementById("eduHeadingInput").value = "";
    document.getElementById("eduDetailsInput").value = "";
    renderMiniList("eduListForm", educations);
}

function addExperience() {
    const heading = document.getElementById("expHeadingInput").value.trim();
    const details = document.getElementById("expDetailsInput").value.trim();

    if (!heading) {
        alert("Please enter a heading for experience.");
        return;
    }

    experiences.push({ heading, details });
    document.getElementById("expHeadingInput").value = "";
    document.getElementById("expDetailsInput").value = "";
    renderMiniList("expListForm", experiences);
}

function addProject() {
    const heading = document.getElementById("projectHeadingInput").value.trim();
    const details = document.getElementById("projectDetailsInput").value.trim();

    if (!heading) {
        alert("Please enter a heading for project.");
        return;
    }

    projects.push({ heading, details });
    document.getElementById("projectHeadingInput").value = "";
    document.getElementById("projectDetailsInput").value = "";
    renderMiniList("projectListForm", projects);
}

function addAchievement() {
    const heading = document.getElementById("achHeadingInput").value.trim();
    const details = document.getElementById("achDetailsInput").value.trim();

    if (!heading) {
        alert("Please enter a heading for achievement.");
        return;
    }

    achievements.push({ heading, details });
    document.getElementById("achHeadingInput").value = "";
    document.getElementById("achDetailsInput").value = "";
    renderMiniList("achListForm", achievements);
}

function addPosition() {
    const heading = document.getElementById("posHeadingInput").value.trim();
    const details = document.getElementById("posDetailsInput").value.trim();

    if (!heading) {
        alert("Please enter a heading for position.");
        return;
    }

    positions.push({ heading, details });
    document.getElementById("posHeadingInput").value = "";
    document.getElementById("posDetailsInput").value = "";
    renderMiniList("posListForm", positions);
}

/* Render small lists in form (for user confirmation) */
function renderMiniList(elementId, items) {
    const ul = document.getElementById(elementId);
    ul.innerHTML = "";
    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.details
            ? `${item.heading} – ${item.details.replace(/\n/g, " / ")}`
            : item.heading;
        ul.appendChild(li);
    });
}

/* ---------- STEP / WIZARD LOGIC ---------- */

let currentStep = 1;
const totalSteps = 4;

function showStep(step) {
    for (let i = 1; i <= totalSteps; i++) {
        const stepDiv = document.getElementById(`step-${i}`);
        if (stepDiv) {
            stepDiv.classList.toggle("active", i === step);
        }
    }
    document.getElementById("stepNumber").innerText = step;
    document.getElementById("backBtn").disabled = step === 1;
    document.getElementById("nextBtn").disabled = step === totalSteps;
}

function nextStep() {
    if (currentStep < totalSteps) {
        currentStep++;
        showStep(currentStep);
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
    }
}

// Ensure initial step is shown
document.addEventListener("DOMContentLoaded", () => {
    showStep(currentStep);
});

/* ---------- GENERATE RESUME ---------- */

function generateResume() {
    // ----- BASIC DETAILS -----
    const name = document.getElementById("nameInput").value.trim();
    const email = document.getElementById("emailInput").value.trim();
    const phone = document.getElementById("phoneInput").value.trim();
    const location = document.getElementById("locationInput").value.trim();
    const github = document.getElementById("githubInput").value.trim();
    const linkedin = document.getElementById("linkedinInput").value.trim();
    const portfolio = document.getElementById("portfolioInput").value.trim();

    document.getElementById("nameDisplay").innerText = name || "Your Name";

    // Contact line (with clickable links)
    const contactParts = [];

    if (email) {
        const safeMail = email.replace(/"/g, "");
        contactParts.push(`<a href="mailto:${safeMail}">${safeMail}</a>`);
    }

    if (phone) {
        const safePhone = phone.replace(/"/g, "");
        contactParts.push(`<a href="tel:${safePhone}">${safePhone}</a>`);
    }

    if (location) {
        contactParts.push(location);
    }

    if (github) {
        let url = github.trim();
        if (!/^https?:\/\//i.test(url)) {
            url = "https://" + url;
        }
        contactParts.push(`<a href="${url}" target="_blank">GitHub</a>`);
    }

    if (linkedin) {
        let url = linkedin.trim();
        if (!/^https?:\/\//i.test(url)) {
            url = "https://" + url;
        }
        contactParts.push(`<a href="${url}" target="_blank">LinkedIn</a>`);
    }

    if (portfolio) {
        let url = portfolio.trim();
        if (!/^https?:\/\//i.test(url)) {
            url = "https://" + url;
        }
        contactParts.push(`<a href="${url}" target="_blank">Portfolio</a>`);
    }

    const contactDisplay = document.getElementById("contactDisplay");
    contactDisplay.innerHTML = contactParts.join(" | ");

    // ----- DESIGN PREFERENCES -----
    const color = document.getElementById("colorInput").value;
    const fontSize = document.getElementById("fontSizeInput").value;
    const align = document.getElementById("alignInput").value;
    const headerAlign = document.getElementById("headerAlignInput").value;

    const resume = document.getElementById("resumeOutput");
    resume.style.fontSize = fontSize; // base font-size
    resume.style.textAlign = align;

    const header = document.querySelector(".resume-header");
    if (header) header.style.textAlign = headerAlign;

    const headings = resume.querySelectorAll(".section h2, .resume-header h1");
    headings.forEach(h => (h.style.color = color));

    resume.style.borderColor = color;

    // ----- SUMMARY -----
    const includeSummary = document.getElementById("includeSummary").checked;
    const summaryText = document.getElementById("summaryInput").value.trim();
    const summarySection = document.getElementById("summarySection");
    const summaryDisplay = document.getElementById("summaryDisplay");

    if (includeSummary && summaryText) {
        summarySection.style.display = "block";
        summaryDisplay.innerText = summaryText;
    } else {
        summarySection.style.display = "none";
        summaryDisplay.innerText = "";
    }

    // ----- SKILLS -----
    const includeSkills = document.getElementById("includeSkills").checked;
    const skillsSection = document.getElementById("skillsSection");
    const skillsDisplay = document.getElementById("skillsDisplay");
    skillsDisplay.innerHTML = "";

    if (includeSkills && skills.length > 0) {
        skillsSection.style.display = "block";
        skills.forEach(skill => {
            const li = document.createElement("li");
            li.innerText = skill;
            skillsDisplay.appendChild(li);
        });
    } else {
        skillsSection.style.display = "none";
    }

    // Helper for sections with heading + details (line by line, no extra bullets per line)
    function renderSection(includeCheckboxId, dataArray, sectionId, listId) {
        const include = document.getElementById(includeCheckboxId).checked;
        const section = document.getElementById(sectionId);
        const list = document.getElementById(listId);
        list.innerHTML = "";

        if (include && dataArray.length > 0) {
            section.style.display = "block";
            dataArray.forEach(item => {
                const li = document.createElement("li");

                const headingEl = document.createElement("div");
                headingEl.innerHTML = `<strong>${item.heading}</strong>`;
                li.appendChild(headingEl);

                if (item.details && item.details.trim() !== "") {
                    const detailsDiv = document.createElement("div");
                    const lines = item.details
                        .split("\n")
                        .map(l => l.trim())
                        .filter(l => l !== "");
                    // each detail line on a new line, no extra bullets
                    detailsDiv.innerHTML = lines.join("<br>");
                    detailsDiv.className = "item-details";
                    li.appendChild(detailsDiv);
                }

                list.appendChild(li);
            });
        } else {
            section.style.display = "none";
        }
    }

    // ----- EDUCATION -----
    renderSection("includeEdu", educations, "eduSection", "eduDisplay");

    // ----- EXPERIENCE -----
    renderSection("includeExp", experiences, "expSection", "expDisplay");

    // ----- PROJECTS -----
    renderSection("includeProjects", projects, "projectSection", "projectDisplay");

    // ----- ACHIEVEMENTS -----
    renderSection("includeAch", achievements, "achSection", "achDisplay");

    // ----- POSITIONS OF RESPONSIBILITY -----
    renderSection("includePos", positions, "posSection", "posDisplay");

    // ----- ATS SCORE -----
    calculateATS({
        name,
        email,
        phone,
        location,
        summaryText,
        skills,
        educations,
        experiences,
        projects,
        achievements,
        positions
    });
}

/* ---------- ATS SCORING (simple frontend logic) ---------- */

function calculateATS(data) {
    let score = 0;
    let tips = [];

    // Contact info
    if (data.name && data.email && data.phone) {
        score += 20;
    } else {
        tips.push("Add full name, email and phone number.");
    }

    // Summary
    if (data.summaryText && data.summaryText.split(" ").length >= 20) {
        score += 10;
    } else if (data.summaryText) {
        score += 5;
        tips.push("Make professional summary at least 2–3 detailed lines.");
    } else {
        tips.push("Add a professional summary to improve ATS impact.");
    }

    // Skills count
    if (data.skills.length >= 8) {
        score += 15;
    } else if (data.skills.length >= 4) {
        score += 10;
        tips.push("Add more relevant technical and soft skills (6–10 is good).");
    } else {
        tips.push("Add more skills. ATS likes a clear skills section.");
    }

    // Education
    if (data.educations.length > 0) score += 10;
    else tips.push("Include your education section.");

    // Experience
    if (data.experiences.length > 0) score += 15;
    else tips.push("Add internships or responsibilities as experience.");

    // Projects
    if (data.projects.length > 0) score += 10;

    // Achievements
    if (data.achievements.length > 0) score += 10;

    // Positions
    if (data.positions.length > 0) score += 5;

    // Overall content length (approx)
    const textPieces = [];

    textPieces.push(data.summaryText);
    data.skills.forEach(s => textPieces.push(s));
    data.educations.forEach(e => {
        textPieces.push(e.heading);
        textPieces.push(e.details);
    });
    data.experiences.forEach(e => {
        textPieces.push(e.heading);
        textPieces.push(e.details);
    });
    data.projects.forEach(p => {
        textPieces.push(p.heading);
        textPieces.push(p.details);
    });
    data.achievements.forEach(a => {
        textPieces.push(a.heading);
        textPieces.push(a.details);
    });
    data.positions.forEach(p => {
        textPieces.push(p.heading);
        textPieces.push(p.details);
    });

    const combinedText = textPieces.join(" ").trim();
    const wordCount = combinedText === "" ? 0 : combinedText.split(/\s+/).length;

    if (wordCount >= 150 && wordCount <= 600) {
        score += 10;
    } else if (wordCount < 150) {
        tips.push("Your resume is too short. Add more details.");
    } else if (wordCount > 600) {
        tips.push("Your resume is long. Try to keep it concise (around one page).");
    }

    if (score > 100) score = 100;

    const atsText = document.getElementById("atsScoreText");
    atsText.innerHTML = `
        <strong>ATS Score: ${score} / 100</strong><br>
        ${
            tips.length
                ? "Suggestions:<br>- " + tips.join("<br>- ")
                : "Looks strong for ATS scanners!"
        }
    `;
}
