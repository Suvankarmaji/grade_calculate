
const subjects = [
    { name: "Math", color: "#e74c3c" },
    { name: "Science", color: "#3498db" },
    { name: "English", color: "#2ecc71" },
    { name: "History", color: "#f39c12" },
    { name: "Art", color: "#9b59b6" }
];


let scores = [];


function getLetterGrade(score) {
    if (score >= 90 && score <= 100) {
        return { grade: "A", class: "grade-A" };
    } else if (score >= 80 && score < 90) {
        return { grade: "B", class: "grade-B" };
    } else if (score >= 70 && score < 80) {
        return { grade: "C", class: "grade-C" };
    } else if (score >= 60 && score < 70) {
        return { grade: "D", class: "grade-D" };
    } else {
        return { grade: "F", class: "grade-F" };
    }
}


document.addEventListener('DOMContentLoaded', function() {
    createSubjectInputs();
    document.getElementById('calculateBtn').addEventListener('click', calculateGrade);
});


function createSubjectInputs() {
    const container = document.getElementById('subjectInputs');
    
    subjects.forEach((subject, index) => {
        const div = document.createElement('div');
        div.className = 'subject-input';
        div.style.borderLeft = `4px solid ${subject.color}`;
        
        const label = document.createElement('label');
        label.htmlFor = `subject${index}`;
        label.textContent = `${subject.name} Score (0-100):`;
        label.style.color = subject.color;
        
        const input = document.createElement('input');
        input.type = 'number';
        input.id = `subject${index}`;
        input.min = 0;
        input.max = 100;
        input.step = 0.1;
        input.placeholder = 'Enter score';
        
        
        const gradeDisplay = document.createElement('div');
        gradeDisplay.id = `grade${index}`;
        gradeDisplay.className = 'subject-grade hidden';
        
        const errorSpan = document.createElement('span');
        errorSpan.className = 'error';
        errorSpan.id = `error${index}`;
        
        
        input.addEventListener('input', function() {
            updateIndividualGrade(index, this.value);
        });
        
        div.appendChild(label);
        div.appendChild(input);
        div.appendChild(gradeDisplay);
        div.appendChild(errorSpan);
        container.appendChild(div);
    });
}


function updateIndividualGrade(index, value) {
    const gradeDisplay = document.getElementById(`grade${index}`);
    const errorElement = document.getElementById(`error${index}`);
    
    if (value === '' || isNaN(value)) {
        gradeDisplay.classList.add('hidden');
        errorElement.textContent = '';
        return;
    }
    
    const score = parseFloat(value);
    
    
    if (score < 0 || score > 100) {
        gradeDisplay.classList.add('hidden');
        errorElement.textContent = 'Score must be between 0 and 100';
        return;
    }
    
    errorElement.textContent = '';
    
    
    const gradeInfo = getLetterGrade(score);
    gradeDisplay.textContent = gradeInfo.grade;
    gradeDisplay.className = `subject-grade ${gradeInfo.class}`;
    gradeDisplay.classList.remove('hidden');
}


function validateScore(score, index) {
    const errorElement = document.getElementById(`error${index}`);
    
    if (score === '') {
        errorElement.textContent = 'Please enter a score';
        return false;
    }
    
    const numScore = parseFloat(score);
    
    if (isNaN(numScore)) {
        errorElement.textContent = 'Please enter a valid number';
        return false;
    }
    
    if (numScore < 0 || numScore > 100) {
        errorElement.textContent = 'Score must be between 0 and 100';
        return false;
    }
    
    errorElement.textContent = '';
    return true;
}


function calculateGrade() {
    const resultsDiv = document.getElementById('results');
    const individualScoresDiv = document.getElementById('individualScores');
    const averageDisplay = document.getElementById('averageDisplay');
    const overallGradeDisplay = document.getElementById('overallGradeDisplay');
    const gradeDescription = document.getElementById('gradeDescription');
    
    
    scores = [];
    let allValid = true;
    
    
    for (let i = 0; i < subjects.length; i++) {
        const input = document.getElementById(`subject${i}`);
        const scoreValue = input.value.trim();
        
        if (!validateScore(scoreValue, i)) {
            allValid = false;
        } else {
            scores.push({
                subject: subjects[i].name,
                score: parseFloat(scoreValue),
                color: subjects[i].color
            });
        }
    }
    
    if (!allValid) {
        resultsDiv.classList.add('hidden');
        alert('Please fix all errors before calculating.');
        return;
    }
    
    
    let sum = 0;
    for (let i = 0; i < scores.length; i++) {
        sum += scores[i].score;
    }
    const average = sum / scores.length;
    
    
    const overallGradeInfo = getLetterGrade(average);
    
    
    individualScoresDiv.innerHTML = '<h3>Individual Subject Grades:</h3>';
    scores.forEach(item => {
        const subjectGradeInfo = getLetterGrade(item.score);
        
        const subjectDiv = document.createElement('div');
        subjectDiv.className = 'subject-result';
        
        subjectDiv.innerHTML = `
            <div class="subject-name">${item.subject}</div>
            <div class="subject-score">
                <span>${item.score.toFixed(1)}</span>
                <div class="subject-grade ${subjectGradeInfo.class}">${subjectGradeInfo.grade}</div>
            </div>
        `;
        
        individualScoresDiv.appendChild(subjectDiv);
    });
    
    
    averageDisplay.textContent = `Average Score: ${average.toFixed(1)}`;
    overallGradeDisplay.textContent = overallGradeInfo.grade;
    overallGradeDisplay.className = `grade-display ${overallGradeInfo.class}`;
    
    
    let description;
    switch(overallGradeInfo.grade) {
        case 'A':
            description = "🎉 Excellent! Outstanding performance across all subjects!";
            break;
        case 'B':
            description = "👍 Good job! Solid performance with room for excellence.";
            break;
        case 'C':
            description = "✅ Satisfactory. Meets basic requirements.";
            break;
        case 'D':
            description = "⚠️ Needs Improvement. Focus on core concepts.";
            break;
        case 'F':
            description = "📚 Requires significant improvement. Consider seeking help.";
            break;
        default:
            description = "";
    }
    gradeDescription.textContent = description;
    
    
    resultsDiv.classList.remove('hidden');
    
    
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}


document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        calculateGrade();
    }
});