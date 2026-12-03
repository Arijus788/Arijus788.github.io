const skills = [
    { name: "Embedded Systems", status: "Planned", xp: 60 },
    { name: "JavaScript", status: "Planned", xp: 50 },
    { name: "Python", status: "In Progress", xp: 70 },
    { name: "Electronics", status: "In Progress", xp: 60 },
    { name: "MATLAB", status: "In Progress", xp: 40 },
    { name: "HTML", status: "Completed", xp: 60 },
    { name: "CSS", status: "Completed", xp: 50 },
    { name: "C++ Basics", status: "Completed", xp: 70 }
];
function renderSkills() {
    const planned = document.getElementById("plannedSkills");
    const inProgress = document.getElementById("inProgressSkills");
    const completed = document.getElementById("completedSkills");

    planned.innerHTML = "<h4>Planned</h4>";
    inProgress.innerHTML = "<h4>In Progress</h4>";
    completed.innerHTML = "<h4>Completed</h4>";

    skills.forEach(function(skill) {
        const card = document.createElement("div");
        card.className = "skill-card";

       card.innerHTML = `
    <h5>${skill.name}</h5>
    <p>Status: ${skill.status}</p>
    <span>${skill.xp} XP</span>

    <select class="form-select mt-2">
        <option value="Planned">Planned</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
    </select>
`;

const select = card.querySelector("select");
select.value = skill.status;

select.addEventListener("change", function() {
    skill.status = select.value;
    saveSkills();
    renderSkills();
    updateXP();
    updateStatistics();
});

        if (skill.status === "Planned") {
            planned.appendChild(card);
        } else if (skill.status === "In Progress") {
            inProgress.appendChild(card);
        } else if (skill.status === "Completed") {
            completed.appendChild(card);
        }
    });
}

function updateXP() {
    let totalXP = 0;

    skills.forEach(function(skill) {
        if (skill.status === "Completed") {
            totalXP += skill.xp;
        }
    });

    let level;
    let rank;

    if (totalXP < 50) {
        level = 1;
        rank = "Beginner";
    } else if (totalXP < 150) {
        level = 2;
        rank = "Trainee";
    } else if (totalXP < 300) {
        level = 3;
        rank = "Specialist";
    } else {
        level = 4;
        rank = "Professional";
    }

    document.getElementById("totalXP").innerText = totalXP + " XP";
    document.getElementById("currentLevel").innerText = "Level " + level;
    document.getElementById("currentRank").innerText = rank;
    let minXP;
let maxXP;

if (level === 1) {
    minXP = 0;
    maxXP = 50;
} else if (level === 2) {
    minXP = 50;
    maxXP = 150;
} else if (level === 3) {
    minXP = 150;
    maxXP = 300;
} else {
    minXP = 300;
    maxXP = 300;
}

const progress = level === 4 ? 100 :
    ((totalXP - minXP) / (maxXP - minXP)) * 100;

document.getElementById("xpFill").style.width = progress + "%";
document.getElementById("xpFill").innerText = Math.round(progress) + "%";

document.getElementById("progressTitle").innerText =
    level === 4 ? "Maximum Level" : "Progress to Level " + (level + 1);

document.getElementById("progressXP").innerText =
    totalXP + " / " + maxXP + " XP";

document.getElementById("remainingXP").innerText =
    level === 4 ? "Maximum level reached" : (maxXP - totalXP) + " XP remaining";
}

function updateStatistics() {
    const total = skills.length;

    const completed = skills.filter(function(skill) {
        return skill.status === "Completed";
    }).length;

    const percentage = (completed / total) * 100;

    document.getElementById("totalSkills").innerText = total;
    document.getElementById("completedCount").innerText = completed;
    document.getElementById("completionRate").innerText = percentage + "%";
}

function saveSkills() {
    localStorage.setItem("skills", JSON.stringify(skills));
}

function loadSkills() {
    const savedSkills = localStorage.getItem("skills");

    if (savedSkills) {
        const stored = JSON.parse(savedSkills);

        skills.forEach(function(skill) {
            const saved = stored.find(function(item) {
                return item.name === skill.name;
            });

            if (saved) {
                skill.status = saved.status;
            }
        });
    }
}

loadSkills();
renderSkills();
updateXP();
updateStatistics();