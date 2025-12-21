// Dummy data for demonstration
const dummyData = {
    projects: [
        {
            id: 'PROJ-001',
            name: 'Website Redesign',
            description: 'Complete redesign of company website with modern UI/UX principles and responsive design.',
            status: 'active',
            progress: 65,
            teamSize: 5,
            deadline: '2024-03-15'
        },
        {
            id: 'PROJ-002',
            name: 'Mobile App Development',
            description: 'Development of cross-platform mobile application for iOS and Android.',
            status: 'active',
            progress: 40,
            teamSize: 8,
            deadline: '2024-04-20'
        },
        {
            id: 'PROJ-003',
            name: 'API Integration',
            description: 'Integration of third-party APIs for payment processing and analytics.',
            status: 'planning',
            progress: 15,
            teamSize: 3,
            deadline: '2024-05-01'
        },
        {
            id: 'PROJ-004',
            name: 'Database Migration',
            description: 'Migration from legacy database system to cloud-based solution.',
            status: 'completed',
            progress: 100,
            teamSize: 4,
            deadline: '2024-02-28'
        },
        {
            id: 'PROJ-005',
            name: 'Security Audit',
            description: 'Comprehensive security audit and vulnerability assessment.',
            status: 'active',
            progress: 80,
            teamSize: 6,
            deadline: '2024-03-10'
        },
        {
            id: 'PROJ-006',
            name: 'DevOps Pipeline',
            description: 'Setup of CI/CD pipeline with automated testing and deployment.',
            status: 'active',
            progress: 55,
            teamSize: 4,
            deadline: '2024-03-25'
        }
    ],
    tasks: [
        {
            id: 'TASK-101',
            projectId: 'PROJ-001',
            projectName: 'Website Redesign',
            name: 'Design homepage mockup',
            assignee: 'Sarah Johnson',
            status: 'complete',
            dueDate: '2024-02-15'
        },
        {
            id: 'TASK-102',
            projectId: 'PROJ-001',
            projectName: 'Website Redesign',
            name: 'Implement responsive navigation',
            assignee: 'Mike Chen',
            status: 'in-progress',
            dueDate: '2024-02-20'
        },
        {
            id: 'TASK-103',
            projectId: 'PROJ-002',
            projectName: 'Mobile App Development',
            name: 'Setup development environment',
            assignee: 'Emily Davis',
            status: 'complete',
            dueDate: '2024-02-10'
        },
        {
            id: 'TASK-104',
            projectId: 'PROJ-002',
            projectName: 'Mobile App Development',
            name: 'Design user authentication flow',
            assignee: 'David Wilson',
            status: 'in-progress',
            dueDate: '2024-02-25'
        },
        {
            id: 'TASK-105',
            projectId: 'PROJ-005',
            projectName: 'Security Audit',
            name: 'Run vulnerability scans',
            assignee: 'Alex Martinez',
            status: 'complete',
            dueDate: '2024-02-18'
        },
        {
            id: 'TASK-106',
            projectId: 'PROJ-005',
            projectName: 'Security Audit',
            name: 'Review security policies',
            assignee: 'Jessica Brown',
            status: 'pending',
            dueDate: '2024-03-01'
        },
        {
            id: 'TASK-107',
            projectId: 'PROJ-006',
            projectName: 'DevOps Pipeline',
            name: 'Configure Jenkins jobs',
            assignee: 'Ryan Taylor',
            status: 'in-progress',
            dueDate: '2024-02-22'
        },
        {
            id: 'TASK-108',
            projectId: 'PROJ-003',
            projectName: 'API Integration',
            name: 'Research payment gateway APIs',
            assignee: 'Lisa Anderson',
            status: 'pending',
            dueDate: '2024-03-05'
        }
    ]
};

// Initialize dashboard
function initDashboard() {
    updateStats();
    renderProjects();
    renderTasks();
}

// Update statistics
function updateStats() {
    const totalProjects = dummyData.projects.length;
    const completedTasks = dummyData.tasks.filter(t => t.status === 'complete').length;
    const pendingTasks = dummyData.tasks.filter(t => t.status === 'pending').length;
    const teamMembers = new Set(dummyData.tasks.map(t => t.assignee)).size;

    document.getElementById('total-projects').textContent = totalProjects;
    document.getElementById('completed-tasks').textContent = completedTasks;
    document.getElementById('pending-tasks').textContent = pendingTasks;
    document.getElementById('team-members').textContent = teamMembers;
}

// Render projects
function renderProjects() {
    const container = document.getElementById('projects-container');
    container.innerHTML = '';

    dummyData.projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';

        const statusClass = `status-${project.status}`;
        const statusText = project.status.charAt(0).toUpperCase() + project.status.slice(1);

        projectCard.innerHTML = `
            <div class="project-header">
                <div class="project-title">${project.name}</div>
                <span class="project-status ${statusClass}">${statusText}</span>
            </div>
            <div class="project-description">${project.description}</div>
            <div class="project-meta">
                <span>Progress: ${project.progress}%</span>
                <span>Team: ${project.teamSize} members</span>
            </div>
        `;

        container.appendChild(projectCard);
    });
}

// Render tasks table
function renderTasks() {
    const container = document.getElementById('tasks-container');
    container.innerHTML = '';

    dummyData.tasks.forEach(task => {
        const row = document.createElement('tr');

        const statusClass = `status-${task.status.replace('-', '-')}`;
        const statusText = task.status.split('-').map(word => 
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');

        row.innerHTML = `
            <td>${task.id}</td>
            <td>${task.projectName}</td>
            <td>${task.name}</td>
            <td>${task.assignee}</td>
            <td><span class="task-status ${statusClass}">${statusText}</span></td>
            <td>${formatDate(task.dueDate)}</td>
        `;

        container.appendChild(row);
    });
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    initDashboard();

    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

