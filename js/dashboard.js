// Simple local storage based project management (personal use)
let projects = JSON.parse(localStorage.getItem('hub_projects')) || [];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  updateStats();
  renderProjects();
  setupNavigation();
  setupDeployForm();
});

function setupNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const section = this.getAttribute('data-section');
      showSection(section);
    });
  });
}

function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll('.section').forEach(sec => {
    sec.classList.remove('active');
  });

  // Show selected section
  document.getElementById(sectionId).classList.add('active');

  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('data-section') === sectionId) {
      item.classList.add('active');
    }
  });
}

function setupDeployForm() {
  const form = document.getElementById('deployForm');
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('projectName').value.trim();
    const type = document.getElementById('projectType').value;
    const repo = document.getElementById('repoUrl').value.trim();
    const notes = document.getElementById('notes').value.trim();

    if (!name || !type) {
      alert('Please fill in the required fields.');
      return;
    }

    const newProject = {
      id: Date.now(),
      name: name,
      type: type,
      repo: repo || null,
      notes: notes || null,
      status: 'Deployed',
      createdAt: new Date().toLocaleString()
    };

    projects.push(newProject);
    localStorage.setItem('hub_projects', JSON.stringify(projects));

    // Reset form
    form.reset();

    // Update UI
    updateStats();
    renderProjects();
    showSection('projects');

    alert('Project "' + name + '" has been added successfully!');
  });
}

function renderProjects() {
  const container = document.getElementById('projectsList');

  if (projects.length === 0) {
    container.innerHTML = '<p class="empty-state">No projects yet. Create your first project to get started.</p>';
    return;
  }

  container.innerHTML = projects.map(project => `
    <div class="project-item">
      <div class="project-info">
        <h3>${project.name}</h3>
        <p>${project.type} • ${project.status} • ${project.createdAt}</p>
      </div>
      <button class="btn secondary" onclick="deleteProject(${project.id})">Delete</button>
    </div>
  `).join('');
}

function deleteProject(id) {
  if (confirm('Are you sure you want to delete this project?')) {
    projects = projects.filter(p => p.id !== id);
    localStorage.setItem('hub_projects', JSON.stringify(projects));
    updateStats();
    renderProjects();
  }
}

function updateStats() {
  document.getElementById('totalProjects').textContent = projects.length;
  document.getElementById('activeDeployments').textContent = projects.length;
  document.getElementById('lastDeploy').textContent = projects.length > 0 
    ? projects[projects.length - 1].createdAt.split(',')[0] 
    : '—';
}

function saveSettings() {
  const name = document.getElementById('displayName').value;
  const email = document.getElementById('userEmail').value;
  
  localStorage.setItem('hub_settings', JSON.stringify({ name, email }));
  alert('Settings saved successfully!');
}

// Load settings if they exist
const savedSettings = JSON.parse(localStorage.getItem('hub_settings'));
if (savedSettings) {
  document.getElementById('displayName').value = savedSettings.name || 'Personal Account';
  document.getElementById('userEmail').value = savedSettings.email || '';
    }
