const fs = require('fs');
const path = require('path');

const srcFile = path.join(__dirname, '..', 'home.html.pre-react-sync.bak');
let content = fs.readFileSync(srcFile, 'utf8');

// 1. Add Firebase Compat CDN scripts into <head>
const firebaseHead = `
  <!-- Firebase App & Services (Compat CDN for standalone HTML execution) -->
  <script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"></script>
  <script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-auth-compat.js"></script>
  <script src="https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore-compat.js"></script>
`;

if (!content.includes('firebase-app-compat.js')) {
  content = content.replace('</head>', `${firebaseHead}\n</head>`);
}

// 2. Extra CSS for Onboarding & Edit views
const extraStyles = `
    /* ================================================================= */
    /* USER PROFILE CREATION & EDIT STYLES                              */
    /* ================================================================= */
    .ob-container {
      max-width: 840px;
      margin: 0 auto;
    }
    .ob-card {
      background-color: #FFFFFF;
      border-radius: var(--radius-lg);
      border: 1px solid var(--border-light);
      padding: 28px;
      margin-bottom: 24px;
      box-shadow: var(--shadow-sm);
    }
    .ob-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--border-light);
    }
    .ob-card-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-main);
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .ob-label {
      display: block;
      font-size: 12px;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 6px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .ob-input, .ob-select, .ob-textarea {
      width: 100%;
      padding: 10px 14px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-light);
      font-size: 13px;
      font-family: inherit;
      background-color: #FFFFFF;
      color: var(--text-main);
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .ob-input:focus, .ob-select:focus, .ob-textarea:focus {
      border-color: var(--accent-terracotta);
      box-shadow: 0 0 0 3px rgba(232, 89, 58, 0.12);
    }
    .ob-input:disabled, .ob-input[readonly] {
      background-color: var(--bg-page-subtle);
      color: var(--text-muted);
      cursor: not-allowed;
    }
    .ob-item-box {
      background-color: var(--bg-page-subtle);
      border: 1px solid var(--border-light);
      border-radius: var(--radius-md);
      padding: 18px;
      margin-bottom: 14px;
      position: relative;
    }
    .badge-you {
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      background: var(--accent-terracotta);
      color: #FFFFFF;
      padding: 3px 8px;
      border-radius: var(--radius-pill);
    }
    .banner-submitted {
      background: linear-gradient(135deg, #EDF4ED 0%, #E2EFE2 100%);
      border: 1px solid rgba(56, 102, 65, 0.25);
      border-radius: var(--radius-lg);
      padding: 20px 24px;
      margin-bottom: 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      animation: fadeIn 0.4s ease-out;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .btn-edit-profile {
      background-color: var(--accent-terracotta);
      color: #FFFFFF;
      font-size: 13px;
      font-weight: 700;
      padding: 9px 20px;
      border-radius: var(--radius-pill);
      border: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s;
    }
    .btn-edit-profile:hover {
      background-color: var(--accent-terracotta-hover);
      transform: translateY(-1px);
    }
    .profile-grid-2col {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 28px;
    }
    @media (max-width: 900px) {
      .profile-grid-2col {
        grid-template-columns: 1fr !important;
      }
    }
    .status-chip {
      font-size: 11px;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: var(--radius-pill);
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .status-chip-participated {
      background: var(--accent-sage-subtle);
      border: 1px solid rgba(56, 102, 65, 0.2);
      color: var(--accent-sage);
    }
    .status-chip-won {
      background: #FEF3C7;
      border: 1px solid rgba(217, 119, 6, 0.3);
      color: #B45309;
    }
`;

if (!content.includes('.banner-submitted')) {
  content = content.replace('</style>', `${extraStyles}\n</style>`);
}

// 3. Insert Onboarding & Profile Edit view sections before <div id="feedView"
const viewSections = `
    <!-- ================================================================= -->
    <!-- 1B. USER PROFILE CREATION VIEW (ONBOARDING)                       -->
    <!-- ================================================================= -->
    <div id="onboardingView" class="view-section">
      <div class="container-custom" style="padding-top: 32px; padding-bottom: 80px;" id="onboardingContent">
        <!-- Rendered by JS -->
      </div>
    </div>

    <!-- ================================================================= -->
    <!-- 1C. USER PROFILE EDIT VIEW                                        -->
    <!-- ================================================================= -->
    <div id="profileEditView" class="view-section">
      <div class="container-custom" style="padding-top: 32px; padding-bottom: 80px;" id="profileEditContent">
        <!-- Rendered by JS -->
      </div>
    </div>
`;

if (!content.includes('id="onboardingView"')) {
  content = content.replace('<div id="feedView"', `${viewSections}\n    <div id="feedView"`);
}

// 4. Update the Floating Dock to add the User Profile Icon button (highlighted in black circle with white icon)
const oldDockProfile = `<button onclick="navigateTo('profile')" id="dock-btn-profile" class="dock-avatar-btn" title="My Profile">
    <img id="dockUserAvatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="Avatar" />
  </button>`;

const newDockProfile = `<button onclick="navigateTo('profile')" id="dock-btn-profile" class="dock-btn" title="My Profile">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  </button>
  <button onclick="navigateTo('profile')" id="dock-avatar-btn" class="dock-avatar-btn" title="My Profile" style="margin-top: 4px; padding-top: 8px; border-top: 1px solid var(--border-light); width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; background: none; border-left: none; border-right: none; border-bottom: none; cursor: pointer;">
    <img id="dockUserAvatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover;" alt="Avatar" />
  </button>`;

if (content.includes(oldDockProfile)) {
  content = content.replace(oldDockProfile, newDockProfile);
}

// Remove 1-Click Persona Demo Cards from Login HTML and preserve the closing </div> for authViewSignIn
const personaCardsStart = content.indexOf('<!-- 1-Click Persona Demo Cards -->');
if (personaCardsStart !== -1) {
  const personaCardsEnd = content.indexOf('<!-- TAB 2: CREATE ACCOUNT', personaCardsStart);
  if (personaCardsEnd !== -1) {
    content = content.substring(0, personaCardsStart) + '</div>\n\n      ' + content.substring(personaCardsEnd);
    console.log('✓ Removed 1-Click Persona Demo Cards from HTML (preserved closing div)');
  }
}

// Clear prefilled persona values in sign up and reset tabs
content = content.replace('value="alex.rivera@stanford.edu"', 'value=""');
content = content.replace('placeholder="Riya"', 'placeholder="Your Name"');

// Remove persona-card-item CSS styles
content = content.replace(/\.persona-card-item[\s\S]*?\.persona-card-item:hover[\s\S]*?}/, '');

// Update Google button in login
content = content.replace("handleQuickPersonaLogin('student-priya')", "handleGoogleSignIn()");
content = content.replace("bypassToPlatform('student-alex')", "bypassToPlatform('guest-innovator')");
content = content.replace('<!-- Sign Out / Switch Persona -->', '<!-- Sign Out -->');

// Insert Auth Error Banner above TAB 1
const errBannerHtml = `
      <!-- Auth Error Notification Banner -->
      <div id="authErrorBanner" style="display: none; background-color: #ffdad6; border: 1px solid #ba1a1a; color: #93000a; padding: 10px 14px; border-radius: 6px; font-size: 13px; margin-bottom: 18px; align-items: center; gap: 8px;">
        <span class="material-symbols-outlined" style="font-size: 18px; color: #ba1a1a;">error</span>
        <span id="authErrorText" style="line-height: 1.4;"></span>
      </div>
`;
content = content.replace('<!-- TAB 1: SIGN IN -->', `${errBannerHtml}\n      <!-- TAB 1: SIGN IN -->`);

// 5. Update the JavaScript logic
const scriptMarker = '<script>';
const scriptEndMarker = '</script>';
const scriptStartIndex = content.lastIndexOf(scriptMarker);
const scriptEndIndex = content.lastIndexOf(scriptEndMarker);

let originalScript = content.substring(scriptStartIndex + scriptMarker.length, scriptEndIndex);

// Add Firebase config and constants to top of script
const fbInitCode = `
    // =================================================================
    // FIREBASE INITIALIZATION & FULL PROFILE MANAGEMENT SYSTEM
    // =================================================================
    const firebaseConfig = {
      apiKey: "AIzaSyA80u-RS3d6UFpcnwG34w09i_fFkgz409w",
      authDomain: "hack-mate-d216d.firebaseapp.com",
      projectId: "hack-mate-d216d",
      storageBucket: "hack-mate-d216d.firebasestorage.app",
      messagingSenderId: "110652460978",
      appId: "1:110652460978:web:b4a6fe0c45f4bdcc299eab"
    };

    let fbApp = null;
    let fbAuth = null;
    let fbDb = null;

    try {
      if (typeof firebase !== 'undefined') {
        fbApp = firebase.apps && firebase.apps.length ? firebase.app() : firebase.initializeApp(firebaseConfig);
        fbAuth = firebase.auth();
        fbDb = firebase.firestore();
        console.log('✓ Firebase SDK connected to hack-mate-d216d');
      }
    } catch(err) {
      console.warn('Firebase notice:', err);
    }

    const DEPARTMENT_OPTIONS = [
      'BE Computer Science and Engineering',
      'BE Electronics and Communication Engineering',
      'BE Electrical and Electronics Engineering',
      'BE Mechanical Engineering',
      'BE Civil Engineering',
      'BE Instrumentation and Control Engineering',
      'BE Robotics and Artificial Intelligence',
      'B.Tech Artificial Intelligence and Data Science',
      'B.Tech Electronics Engineering (VLSI Design & Technology)'
    ];

    const ACADEMIC_YEAR_OPTIONS = ['1st Year', '2nd Year', '3rd Year', '4th Year'];

    let justSubmittedProfile = false;

    // Load custom profiles from localStorage
    function getStoredProfiles() {
      try {
        const raw = localStorage.getItem('hackmate_custom_profiles_v1');
        return raw ? JSON.parse(raw) : [];
      } catch(e) { return []; }
    }
    function saveStoredProfiles(list) {
      try {
        localStorage.setItem('hackmate_custom_profiles_v1', JSON.stringify(list));
      } catch(e) {}
    }

    // Dynamic Form States with requested Powertrain / Asterix examples
    let obState = {
      skills: ['Python'],
      projects: [{ title: 'Smart fridge system', role: 'Hardware', competition: 'Independent Project', participated: true, won: false, winningPosition: null }],
      experiences: [{ role: 'Powertrain', association: 'Asterix' }]
    };

    let editState = {
      skills: [],
      projects: [],
      experiences: []
    };

    function addObSkill() {
      obState.skills.push('');
      renderOnboardingDynamicSections();
    }
    function removeObSkill(idx) {
      if (obState.skills.length <= 1) return;
      obState.skills.splice(idx, 1);
      renderOnboardingDynamicSections();
    }

    function addObProject() {
      obState.projects.push({ title: '', role: '', competition: '', participated: true, won: false, winningPosition: null });
      renderOnboardingDynamicSections();
    }
    function removeObProject(idx) {
      obState.projects.splice(idx, 1);
      renderOnboardingDynamicSections();
    }
    function toggleObWon(idx, checked) {
      obState.projects[idx].won = checked;
      if (checked && !obState.projects[idx].winningPosition) {
        obState.projects[idx].winningPosition = 1;
      }
      renderOnboardingDynamicSections();
    }

    function addObExperience() {
      obState.experiences.push({ role: '', association: '' });
      renderOnboardingDynamicSections();
    }
    function removeObExperience(idx) {
      obState.experiences.splice(idx, 1);
      renderOnboardingDynamicSections();
    }

    function addEditSkill() {
      editState.skills.push('');
      renderEditDynamicSections();
    }
    function removeEditSkill(idx) {
      if (editState.skills.length <= 1) return;
      editState.skills.splice(idx, 1);
      renderEditDynamicSections();
    }

    function addEditProject() {
      editState.projects.push({ title: '', role: '', competition: '', participated: true, won: false, winningPosition: null });
      renderEditDynamicSections();
    }
    function removeEditProject(idx) {
      editState.projects.splice(idx, 1);
      renderEditDynamicSections();
    }
    function toggleEditWon(idx, checked) {
      editState.projects[idx].won = checked;
      if (checked && !editState.projects[idx].winningPosition) {
        editState.projects[idx].winningPosition = 1;
      }
      renderEditDynamicSections();
    }

    function addEditExperience() {
      editState.experiences.push({ role: '', association: '' });
      renderEditDynamicSections();
    }
    function removeEditExperience(idx) {
      editState.experiences.splice(idx, 1);
      renderEditDynamicSections();
    }
`;

// Insert fbInitCode right after `// 1. DATA STATE`
originalScript = originalScript.replace('// 1. DATA STATE', `// 1. DATA STATE\n${fbInitCode}`);

// Add Dynamic UI builders for Onboarding & Edit with Technical Experience and Powertrain / Asterix examples
const extraJsCode = `
    // =================================================================
    // ONBOARDING & PROFILE VIEW IMPLEMENTATIONS
    // =================================================================

    function renderOnboardingDynamicSections() {
      // 1. Skills
      const skillsContainer = document.getElementById('obSkillsList');
      if (skillsContainer) {
        skillsContainer.innerHTML = obState.skills.map((skill, idx) => \`
          <div style="display: flex; gap: 8px; margin-bottom: 10px; align-items: center;">
            <input type="text" value="\${(skill || '').replace(/"/g, '&quot;')}" oninput="obState.skills[\${idx}] = this.value" placeholder="e.g. Python, React, C++" class="ob-input" style="flex: 1;" required />
            <button type="button" onclick="addObSkill()" title="Add another skill" style="width: 38px; height: 38px; border-radius: var(--radius-sm); background: var(--accent-terracotta-subtle); color: var(--accent-terracotta); border: 1px solid var(--accent-terracotta); font-size: 18px; font-weight: 700; display: flex; align-items: center; justify-content: center; cursor: pointer;">+</button>
            \${obState.skills.length > 1 ? \`
              <button type="button" onclick="removeObSkill(\${idx})" title="Remove skill" style="width: 38px; height: 38px; border-radius: var(--radius-sm); background: #FEE2E2; color: #DC2626; border: 1px solid #FECACA; font-size: 16px; font-weight: 700; display: flex; align-items: center; justify-content: center; cursor: pointer;">✕</button>
            \` : ''}
          </div>
        \`).join('');
      }

      // 2. Projects
      const projectsContainer = document.getElementById('obProjectsList');
      if (projectsContainer) {
        projectsContainer.innerHTML = obState.projects.map((proj, idx) => \`
          <div class="ob-item-box">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span style="font-size: 12px; font-weight: 800; text-transform: uppercase; color: var(--accent-terracotta);">Project #\${idx + 1}</span>
              \${obState.projects.length > 1 ? \`
                <button type="button" onclick="removeObProject(\${idx})" style="font-size: 11px; font-weight: 700; color: #DC2626; background: none; border: none; cursor: pointer;">Remove</button>
              \` : ''}
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 10px;">
              <div>
                <label class="ob-label">Project Name *</label>
                <input type="text" class="ob-input" value="\${(proj.title || '').replace(/"/g, '&quot;')}" oninput="obState.projects[\${idx}].title = this.value" placeholder="e.g. Smart fridge system" required />
              </div>
              <div>
                <label class="ob-label">Role in Project *</label>
                <input type="text" class="ob-input" value="\${(proj.role || '').replace(/"/g, '&quot;')}" oninput="obState.projects[\${idx}].role = this.value" placeholder="e.g. Hardware" required />
              </div>
            </div>
            <div style="margin-bottom: 12px;">
              <label class="ob-label">Competition / Type (Optional)</label>
              <input type="text" class="ob-input" value="\${(proj.competition || '').replace(/"/g, '&quot;')}" oninput="obState.projects[\${idx}].competition = this.value" placeholder="e.g. Independent Project, Hackathon" />
            </div>
            <div style="display: flex; align-items: center; gap: 20px; flex-wrap: wrap;">
              <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; cursor: pointer;">
                <input type="checkbox" \${proj.participated ? 'checked' : ''} onchange="obState.projects[\${idx}].participated = this.checked" />
                <span>Participated</span>
              </label>
              <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; cursor: pointer;">
                <input type="checkbox" \${proj.won ? 'checked' : ''} onchange="toggleObWon(\${idx}, this.checked)" />
                <span>Won Award / Position</span>
              </label>
              \${proj.won ? \`
                <div style="display: flex; align-items: center; gap: 6px;">
                  <span style="font-size: 12px; font-weight: 700; color: #B45309;">Position #:</span>
                  <input type="number" min="1" max="10" value="\${proj.winningPosition || 1}" oninput="obState.projects[\${idx}].winningPosition = parseInt(this.value, 10) || 1" class="ob-input" style="width: 70px; padding: 6px 10px;" required />
                </div>
              \` : ''}
            </div>
          </div>
        \`).join('');
      }

      // 3. Technical Experience (with Powertrain in first box and Asterix in second box)
      const experiencesContainer = document.getElementById('obExperiencesList');
      if (experiencesContainer) {
        experiencesContainer.innerHTML = obState.experiences.map((exp, idx) => \`
          <div class="ob-item-box">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span style="font-size: 12px; font-weight: 800; text-transform: uppercase; color: var(--accent-sage);">Technical Experience #\${idx + 1}</span>
              \${obState.experiences.length > 1 ? \`
                <button type="button" onclick="removeObExperience(\${idx})" style="font-size: 11px; font-weight: 700; color: #DC2626; background: none; border: none; cursor: pointer;">Remove</button>
              \` : ''}
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              <div>
                <label class="ob-label">Role / Subsystem *</label>
                <input type="text" class="ob-input" value="\${(exp.role || '').replace(/"/g, '&quot;')}" oninput="obState.experiences[\${idx}].role = this.value" placeholder="e.g. Powertrain" required />
              </div>
              <div>
                <label class="ob-label">Team / Club / Association *</label>
                <input type="text" class="ob-input" value="\${(exp.association || '').replace(/"/g, '&quot;')}" oninput="obState.experiences[\${idx}].association = this.value" placeholder="e.g. Asterix" required />
              </div>
            </div>
          </div>
        \`).join('');
      }
    }

    function renderOnboardingView() {
      const current = getCurrentStudent();
      const container = document.getElementById('onboardingContent');
      if (!container) return;

      const initialName = current.fullName || '';
      const initialEmail = current.email || (fbAuth && fbAuth.currentUser ? fbAuth.currentUser.email : '') || '25v113@psgitech.ac.in';

      container.innerHTML = \`
        <div class="ob-container">
          <div style="margin-bottom: 28px;">
            <div style="display: inline-flex; align-items: center; gap: 8px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--accent-terracotta); background-color: var(--accent-terracotta-subtle); padding: 4px 12px; border-radius: var(--radius-pill); margin-bottom: 12px;">
              <span style="width: 6px; height: 6px; border-radius: 50%; background-color: var(--accent-terracotta);"></span>
              <span>Onboarding • Profile Creation</span>
            </div>
            <h1 class="font-serif" style="font-size: 32px; font-weight: 500; color: var(--text-main); line-height: 1.2;">
              Create Your HackMate Profile
            </h1>
            <p style="font-size: 14px; color: var(--text-secondary); margin-top: 6px;">
              Complete your basic academic details, skills, projects, and technical experience to unlock campus teammate discovery and hackathon team matching.
            </p>
          </div>

          <form id="onboardingForm" onsubmit="handleOnboardingSubmit(event)" style="display: flex; flex-direction: column; gap: 24px;">
            
            <!-- SECTION A: BASIC INFORMATION -->
            <div class="ob-card">
              <div class="ob-card-header">
                <div class="ob-card-title">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--accent-terracotta);"></span>
                  <span>Section A: Basic Information</span>
                </div>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div>
                  <label class="ob-label">Full Name *</label>
                  <input type="text" id="obFullName" class="ob-input" value="\${initialName.replace(/"/g, '&quot;')}" required placeholder="e.g. Dhiya D" />
                </div>
                <div>
                  <label class="ob-label">Academic Year *</label>
                  <select id="obAcademicYear" class="ob-select" required>
                    \${ACADEMIC_YEAR_OPTIONS.map(y => \`<option value="\${y}" \${y === (current.academicYear || '2nd Year') ? 'selected' : ''}>\${y}</option>\`).join('')}
                  </select>
                </div>
                <div style="grid-column: 1 / -1;">
                  <label class="ob-label">Department *</label>
                  <select id="obDepartment" class="ob-select" required>
                    \${DEPARTMENT_OPTIONS.map(d => \`<option value="\${d}" \${d === (current.department || 'B.Tech Electronics Engineering (VLSI Design & Technology)') ? 'selected' : ''}>\${d}</option>\`).join('')}
                  </select>
                </div>
                <div>
                  <label class="ob-label">Email Address (Read-Only)</label>
                  <input type="email" id="obEmail" class="ob-input" value="\${initialEmail.replace(/"/g, '&quot;')}" readonly />
                </div>
                <div>
                  <label class="ob-label">LinkedIn Profile URL</label>
                  <input type="url" id="obLinkedin" class="ob-input" placeholder="https://www.linkedin.com/in/your-profile" value="\${(current.linkedin || '').replace(/"/g, '&quot;')}" />
                </div>
                <div style="grid-column: 1 / -1; margin-top: 4px;">
                  <label class="ob-label">About Me <span style="font-size: 11px; color: var(--text-muted); font-weight: 400;">(Optional)</span></label>
                  <textarea id="obAboutMe" class="ob-input" rows="3" placeholder="Tell potential teammates about your interests, what you're passionate about, and what hackathon projects you want to build..." style="resize: vertical; font-family: inherit; line-height: 1.5;">\${(current.bio || current.aboutMe || '').replace(/</g, '&lt;')}</textarea>
                  <span style="font-size: 11px; color: var(--text-muted); display: block; margin-top: 4px;">A short bio introducing yourself to potential teammates and hackathon collaborators.</span>
                </div>
              </div>
            </div>

            <!-- SECTION B: SKILLS -->
            <div class="ob-card">
              <div class="ob-card-header">
                <div class="ob-card-title">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--accent-terracotta);"></span>
                  <span>Section B: Technical Skills</span>
                </div>
                <button type="button" onclick="addObSkill()" class="pill-button-outline" style="font-size: 12px; padding: 6px 14px;">+ Add Skill</button>
              </div>
              <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 14px;">
                Add your technical competencies. Click the <strong>+</strong> button beside any field to quickly add another skill.
              </p>
              <div id="obSkillsList"></div>
            </div>

            <!-- SECTION C: PROJECTS -->
            <div class="ob-card">
              <div class="ob-card-header">
                <div class="ob-card-title">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--accent-terracotta);"></span>
                  <span>Section C: Projects</span>
                </div>
                <button type="button" onclick="addObProject()" class="pill-button-outline" style="font-size: 12px; padding: 6px 14px;">+ Add Project</button>
              </div>
              <div id="obProjectsList"></div>
            </div>

            <!-- SECTION D: TECHNICAL EXPERIENCE (with Powertrain & Asterix examples) -->
            <div class="ob-card">
              <div class="ob-card-header">
                <div class="ob-card-title">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--accent-sage);"></span>
                  <span>Section D: Technical Experience</span>
                </div>
                <button type="button" onclick="addObExperience()" class="pill-button-outline" style="font-size: 12px; padding: 6px 14px;">+ Add Experience</button>
              </div>
              <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 14px;">
                Collegiate teams, engineering subsystems, clubs, or tech projects.
              </p>
              <div id="obExperiencesList"></div>
            </div>

            <!-- SECTION E: SUBMISSION -->
            <div style="margin-top: 8px;">
              <button type="submit" id="obSubmitBtn" class="pill-button-primary" style="width: 100%; padding: 14px; font-size: 15px; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 8px;">
                <span>Submit Profile & Complete Setup →</span>
              </button>
            </div>

          </form>
        </div>
      \`;

      renderOnboardingDynamicSections();
      navigateTo('onboarding');
    }

    function handleOnboardingSubmit(e) {
      e.preventDefault();
      const current = getCurrentStudent();

      const btn = document.getElementById('obSubmitBtn');
      if (btn) {
        btn.disabled = true;
        btn.innerText = 'Saving profile to cloud...';
      }

      const fullName = (document.getElementById('obFullName').value || '').trim();
      const academicYear = document.getElementById('obAcademicYear').value;
      const department = document.getElementById('obDepartment').value;
      const email = (document.getElementById('obEmail').value || '').trim();
      const linkedin = (document.getElementById('obLinkedin').value || '').trim();
      const aboutMe = (document.getElementById('obAboutMe')?.value || '').trim();

      const cleanSkills = obState.skills.map(s => (s || '').trim()).filter(Boolean);
      if (cleanSkills.length === 0) {
        alert('Please enter at least one skill.');
        if (btn) {
          btn.disabled = false;
          btn.innerText = 'Submit Profile & Complete Setup →';
        }
        return;
      }

      const cleanProjects = obState.projects.map(p => {
        const participated = Boolean(p.participated);
        const won = Boolean(p.won);
        let winningPos = null;
        if (won) {
          const parsed = parseInt(p.winningPosition, 10);
          winningPos = (!isNaN(parsed) && parsed > 0) ? parsed : 1;
        }
        return {
          title: (p.title || '').trim(),
          role: (p.role || '').trim(),
          competition: (p.competition || '').trim(),
          participated: participated,
          won: won,
          winningPosition: winningPos
        };
      }).filter(p => p.title.length > 0);

      const cleanExperiences = obState.experiences.map(exp => ({
        role: (exp.role || '').trim(),
        association: (exp.association || '').trim()
      })).filter(exp => exp.role.length > 0 || exp.association.length > 0);

      const targetUid = current.uid || (fbAuth && fbAuth.currentUser ? fbAuth.currentUser.uid : 'user-self');

      const profilePayload = {
        uid: targetUid,
        fullName: fullName,
        academicYear: academicYear,
        department: department,
        email: email,
        collegeName: 'PSG iTech',
        linkedin: linkedin,
        bio: aboutMe,
        aboutMe: aboutMe,
        skills: cleanSkills.map(sk => ({ name: sk, level: 'Advanced' })),
        projects: cleanProjects,
        experiences: cleanExperiences,
        interests: ['Hackathons', 'Engineering Innovation', 'Collaborative Coding'],
        preferredRoles: [cleanProjects[0]?.role || 'Hardware Engineer'],
        availability: { hoursPerWeek: 20, status: 'Looking for Team' },
        onboardingCompleted: true,
        updatedAt: new Date().toISOString()
      };

      // 1. Cloud Firestore write
      if (fbDb) {
        try {
          fbDb.collection('users').doc(targetUid).set({
            ...profilePayload,
            skills: cleanSkills,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          }, { merge: true })
            .then(() => console.log('✓ Successfully wrote profile to Firestore: users/' + targetUid))
            .catch(err => console.warn('Firestore cloud sync notice:', err));
        } catch(err) {
          console.warn('Firestore write notice:', err);
        }
      }

      // 2. Persist to Local Storage
      const customList = getStoredProfiles().filter(p => p.uid !== targetUid);
      customList.unshift(profilePayload);
      saveStoredProfiles(customList);

      // 3. Update in-memory STUDENTS array
      const existingIdx = STUDENTS.findIndex(s => s.uid === targetUid);
      if (existingIdx !== -1) {
        STUDENTS[existingIdx] = profilePayload;
      } else {
        STUDENTS.unshift(profilePayload);
      }

      currentStudentId = targetUid;
      sessionStorage.setItem('hackmate_logged_in_user', targetUid);

      const av = current.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400';
      profilePayload.avatarUrl = av;
      const hAv = document.getElementById('headerUserAvatar');
      const dAv = document.getElementById('dockUserAvatar');
      if (hAv) hAv.src = av;
      if (dAv) dAv.src = av;

      justSubmittedProfile = true;
      renderStudentProfile(targetUid);
    }

    // =================================================================
    // PROFILE EDIT VIEW IMPLEMENTATIONS
    // =================================================================

    function renderEditDynamicSections() {
      // 1. Skills
      const skillsContainer = document.getElementById('editSkillsList');
      if (skillsContainer) {
        skillsContainer.innerHTML = editState.skills.map((skill, idx) => \`
          <div style="display: flex; gap: 8px; margin-bottom: 10px; align-items: center;">
            <input type="text" value="\${(skill || '').replace(/"/g, '&quot;')}" oninput="editState.skills[\${idx}] = this.value" placeholder="e.g. Python, React" class="ob-input" style="flex: 1;" required />
            <button type="button" onclick="addEditSkill()" title="Add another skill" style="width: 38px; height: 38px; border-radius: var(--radius-sm); background: var(--accent-terracotta-subtle); color: var(--accent-terracotta); border: 1px solid var(--accent-terracotta); font-size: 18px; font-weight: 700; display: flex; align-items: center; justify-content: center; cursor: pointer;">+</button>
            \${editState.skills.length > 1 ? \`
              <button type="button" onclick="removeEditSkill(\${idx})" title="Remove skill" style="width: 38px; height: 38px; border-radius: var(--radius-sm); background: #FEE2E2; color: #DC2626; border: 1px solid #FECACA; font-size: 16px; font-weight: 700; display: flex; align-items: center; justify-content: center; cursor: pointer;">✕</button>
            \` : ''}
          </div>
        \`).join('');
      }

      // 2. Projects
      const projectsContainer = document.getElementById('editProjectsList');
      if (projectsContainer) {
        projectsContainer.innerHTML = editState.projects.map((proj, idx) => \`
          <div class="ob-item-box">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span style="font-size: 12px; font-weight: 800; text-transform: uppercase; color: var(--accent-terracotta);">Project #\${idx + 1}</span>
              \${editState.projects.length > 1 ? \`
                <button type="button" onclick="removeEditProject(\${idx})" style="font-size: 11px; font-weight: 700; color: #DC2626; background: none; border: none; cursor: pointer;">Remove</button>
              \` : ''}
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 10px;">
              <div>
                <label class="ob-label">Project Name *</label>
                <input type="text" class="ob-input" value="\${(proj.title || '').replace(/"/g, '&quot;')}" oninput="editState.projects[\${idx}].title = this.value" placeholder="e.g. Smart fridge system" required />
              </div>
              <div>
                <label class="ob-label">Role in Project *</label>
                <input type="text" class="ob-input" value="\${(proj.role || '').replace(/"/g, '&quot;')}" oninput="editState.projects[\${idx}].role = this.value" placeholder="e.g. Hardware" required />
              </div>
            </div>
            <div style="margin-bottom: 12px;">
              <label class="ob-label">Competition / Type (Optional)</label>
              <input type="text" class="ob-input" value="\${(proj.competition || '').replace(/"/g, '&quot;')}" oninput="editState.projects[\${idx}].competition = this.value" placeholder="e.g. Independent Project" />
            </div>
            <div style="display: flex; align-items: center; gap: 20px; flex-wrap: wrap;">
              <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; cursor: pointer;">
                <input type="checkbox" \${proj.participated ? 'checked' : ''} onchange="editState.projects[\${idx}].participated = this.checked" />
                <span>Participated</span>
              </label>
              <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; font-weight: 600; cursor: pointer;">
                <input type="checkbox" \${proj.won ? 'checked' : ''} onchange="toggleEditWon(\${idx}, this.checked)" />
                <span>Won Award / Position</span>
              </label>
              \${proj.won ? \`
                <div style="display: flex; align-items: center; gap: 6px;">
                  <span style="font-size: 12px; font-weight: 700; color: #B45309;">Position #:</span>
                  <input type="number" min="1" max="10" value="\${proj.winningPosition || 1}" oninput="editState.projects[\${idx}].winningPosition = parseInt(this.value, 10) || 1" class="ob-input" style="width: 70px; padding: 6px 10px;" required />
                </div>
              \` : ''}
            </div>
          </div>
        \`).join('');
      }

      // 3. Technical Experience (with Powertrain & Asterix examples)
      const experiencesContainer = document.getElementById('editExperiencesList');
      if (experiencesContainer) {
        experiencesContainer.innerHTML = editState.experiences.map((exp, idx) => \`
          <div class="ob-item-box">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span style="font-size: 12px; font-weight: 800; text-transform: uppercase; color: var(--accent-sage);">Technical Experience #\${idx + 1}</span>
              \${editState.experiences.length > 1 ? \`
                <button type="button" onclick="removeEditExperience(\${idx})" style="font-size: 11px; font-weight: 700; color: #DC2626; background: none; border: none; cursor: pointer;">Remove</button>
              \` : ''}
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              <div>
                <label class="ob-label">Role / Subsystem *</label>
                <input type="text" class="ob-input" value="\${(exp.role || '').replace(/"/g, '&quot;')}" oninput="editState.experiences[\${idx}].role = this.value" placeholder="e.g. Powertrain" required />
              </div>
              <div>
                <label class="ob-label">Team / Club / Association *</label>
                <input type="text" class="ob-input" value="\${(exp.association || '').replace(/"/g, '&quot;')}" oninput="editState.experiences[\${idx}].association = this.value" placeholder="e.g. Asterix" required />
              </div>
            </div>
          </div>
        \`).join('');
      }
    }

    function renderProfileEditView() {
      const current = getCurrentStudent();
      const container = document.getElementById('profileEditContent');
      if (!container) return;

      editState.skills = (current.skills || []).map(s => typeof s === 'string' ? s : s.name);
      if (editState.skills.length === 0) editState.skills = ['Python'];

      editState.projects = (current.projects || []).map(p => ({
        title: p.title || '',
        role: p.role || '',
        competition: p.competition || '',
        participated: Boolean(p.participated),
        won: Boolean(p.won),
        winningPosition: p.winningPosition || null
      }));
      if (editState.projects.length === 0) {
        editState.projects = [{ title: 'Smart fridge system', role: 'Hardware', competition: 'Independent Project', participated: true, won: false, winningPosition: null }];
      }

      editState.experiences = (current.experiences || []).map(exp => ({
        role: exp.role || '',
        association: exp.association || ''
      }));
      if (editState.experiences.length === 0) {
        editState.experiences = [{ role: 'Powertrain', association: 'Asterix' }];
      }

      container.innerHTML = \`
        <div class="ob-container">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
            <div>
              <button onclick="renderStudentProfile(currentStudentId)" style="font-size: 13px; font-weight: 600; color: var(--text-secondary); margin-bottom: 8px; cursor: pointer;">← Back to Profile</button>
              <h1 class="font-serif" style="font-size: 32px; font-weight: 500; color: var(--text-main);">
                Edit Your HackMate Profile
              </h1>
            </div>
            <button type="button" onclick="renderStudentProfile(currentStudentId)" class="pill-button-outline">Cancel</button>
          </div>

          <form id="profileEditForm" onsubmit="handleProfileEditSubmit(event)" style="display: flex; flex-direction: column; gap: 24px;">
            
            <!-- SECTION A: BASIC INFORMATION -->
            <div class="ob-card">
              <div class="ob-card-header">
                <div class="ob-card-title">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--accent-terracotta);"></span>
                  <span>Basic Information</span>
                </div>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div>
                  <label class="ob-label">Full Name *</label>
                  <input type="text" id="editFullName" class="ob-input" value="\${(current.fullName || '').replace(/"/g, '&quot;')}" required />
                </div>
                <div>
                  <label class="ob-label">Academic Year *</label>
                  <select id="editAcademicYear" class="ob-select" required>
                    \${ACADEMIC_YEAR_OPTIONS.map(y => \`<option value="\${y}" \${y === current.academicYear ? 'selected' : ''}>\${y}</option>\`).join('')}
                  </select>
                </div>
                <div style="grid-column: 1 / -1;">
                  <label class="ob-label">Department *</label>
                  <select id="editDepartment" class="ob-select" required>
                    \${DEPARTMENT_OPTIONS.map(d => \`<option value="\${d}" \${d === current.department ? 'selected' : ''}>\${d}</option>\`).join('')}
                  </select>
                </div>
                <div>
                  <label class="ob-label">Email Address (Read-Only)</label>
                  <input type="email" id="editEmail" class="ob-input" value="\${(current.email || '').replace(/"/g, '&quot;')}" readonly />
                </div>
                <div>
                  <label class="ob-label">LinkedIn Profile URL</label>
                  <input type="url" id="editLinkedin" class="ob-input" placeholder="https://www.linkedin.com/in/your-profile" value="\${(current.linkedin || '').replace(/"/g, '&quot;')}" />
                </div>
                <div style="grid-column: 1 / -1; margin-top: 4px;">
                  <label class="ob-label">About Me <span style="font-size: 11px; color: var(--text-muted); font-weight: 400;">(Optional)</span></label>
                  <textarea id="editAboutMe" class="ob-input" rows="3" placeholder="Tell potential teammates about your interests, what you're passionate about, and what hackathon projects you want to build..." style="resize: vertical; font-family: inherit; line-height: 1.5;">\${(current.bio || current.aboutMe || '').replace(/</g, '&lt;')}</textarea>
                  <span style="font-size: 11px; color: var(--text-muted); display: block; margin-top: 4px;">A short bio introducing yourself to potential teammates and hackathon collaborators.</span>
                </div>
              </div>
            </div>

            <!-- SECTION B: SKILLS -->
            <div class="ob-card">
              <div class="ob-card-header">
                <div class="ob-card-title">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--accent-terracotta);"></span>
                  <span>Technical Skills</span>
                </div>
                <button type="button" onclick="addEditSkill()" class="pill-button-outline" style="font-size: 12px; padding: 6px 14px;">+ Add Skill</button>
              </div>
              <div id="editSkillsList"></div>
            </div>

            <!-- SECTION C: PROJECTS -->
            <div class="ob-card">
              <div class="ob-card-header">
                <div class="ob-card-title">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--accent-terracotta);"></span>
                  <span>Projects</span>
                </div>
                <button type="button" onclick="addEditProject()" class="pill-button-outline" style="font-size: 12px; padding: 6px 14px;">+ Add Project</button>
              </div>
              <div id="editProjectsList"></div>
            </div>

            <!-- SECTION D: TECHNICAL EXPERIENCE (with Powertrain & Asterix examples) -->
            <div class="ob-card">
              <div class="ob-card-header">
                <div class="ob-card-title">
                  <span style="width: 8px; height: 8px; border-radius: 50%; background: var(--accent-sage);"></span>
                  <span>Technical Experience</span>
                </div>
                <button type="button" onclick="addEditExperience()" class="pill-button-outline" style="font-size: 12px; padding: 6px 14px;">+ Add Experience</button>
              </div>
              <div id="editExperiencesList"></div>
            </div>

            <!-- SUBMIT BUTTONS -->
            <div style="display: flex; gap: 14px; margin-top: 8px;">
              <button type="submit" id="editSubmitBtn" class="pill-button-primary" style="flex: 1; padding: 14px; font-size: 15px; font-weight: 700;">
                Save Changes & Update Profile
              </button>
              <button type="button" onclick="renderStudentProfile(currentStudentId)" class="pill-button-outline" style="padding: 14px 28px;">
                Cancel
              </button>
            </div>

          </form>
        </div>
      \`;

      renderEditDynamicSections();
      navigateTo('profileEdit');
    }

    function handleProfileEditSubmit(e) {
      e.preventDefault();
      const current = getCurrentStudent();

      const btn = document.getElementById('editSubmitBtn');
      if (btn) {
        btn.disabled = true;
        btn.innerText = 'Updating profile...';
      }

      const fullName = (document.getElementById('editFullName').value || '').trim();
      const academicYear = document.getElementById('editAcademicYear').value;
      const department = document.getElementById('editDepartment').value;
      const linkedin = (document.getElementById('editLinkedin').value || '').trim();
      const aboutMe = (document.getElementById('editAboutMe')?.value || '').trim();

      const cleanSkills = editState.skills.map(s => (s || '').trim()).filter(Boolean);
      const cleanProjects = editState.projects.map(p => {
        const participated = Boolean(p.participated);
        const won = Boolean(p.won);
        let winningPos = null;
        if (won) {
          const parsed = parseInt(p.winningPosition, 10);
          winningPos = (!isNaN(parsed) && parsed > 0) ? parsed : 1;
        }
        return {
          title: (p.title || '').trim(),
          role: (p.role || '').trim(),
          competition: (p.competition || '').trim(),
          participated: participated,
          won: won,
          winningPosition: winningPos
        };
      }).filter(p => p.title.length > 0);

      const cleanExperiences = editState.experiences.map(exp => ({
        role: (exp.role || '').trim(),
        association: (exp.association || '').trim()
      })).filter(exp => exp.role.length > 0 || exp.association.length > 0);

      const targetUid = current.uid;

      const updated = {
        ...current,
        fullName: fullName,
        academicYear: academicYear,
        department: department,
        linkedin: linkedin,
        bio: aboutMe,
        aboutMe: aboutMe,
        skills: cleanSkills.map(sk => ({ name: sk, level: 'Advanced' })),
        projects: cleanProjects,
        experiences: cleanExperiences,
        onboardingCompleted: true,
        updatedAt: new Date().toISOString()
      };

      if (fbDb) {
        try {
          fbDb.collection('users').doc(targetUid).set({
            ...updated,
            skills: cleanSkills,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
          }, { merge: true })
            .then(() => console.log('✓ Profile updated in Firestore'))
            .catch(err => console.warn('Firestore update notice:', err));
        } catch(err) {
          console.warn('Firestore update error:', err);
        }
      }

      const customList = getStoredProfiles().filter(p => p.uid !== targetUid);
      customList.unshift(updated);
      saveStoredProfiles(customList);

      const idx = STUDENTS.findIndex(s => s.uid === targetUid);
      if (idx !== -1) {
        STUDENTS[idx] = updated;
      }

      justSubmittedProfile = true;
      renderStudentProfile(targetUid);
    }
`;

// Replace `function renderStudentProfile(uid)` implementation with the EXACT 2-column screenshot layout
const origProfileStart = originalScript.indexOf('function renderStudentProfile(uid) {');
const origProfileEnd = originalScript.indexOf('// 9. DASHBOARD', origProfileStart);

const newRenderStudentProfile = `
    function renderStudentProfile(uid) {
      const student = STUDENTS.find(s => s.uid === uid) || getCurrentStudent();
      const current = getCurrentStudent();
      const isSelf = (student.uid === current.uid);
      const match = calculateMatch(current, student);

      const content = document.getElementById('studentProfileContent');
      if (!content) return;

      const skillsList = (student.skills || []).map(sk => typeof sk === 'string' ? sk : sk.name);
      const projectsList = student.projects || [];
      const experiencesList = student.experiences || [];

      // Initials for avatar
      const initials = (student.fullName || 'User')
        .split(' ')
        .map(n => n[0])
        .filter(Boolean)
        .join('')
        .slice(0, 2)
        .toUpperCase();

      content.innerHTML = \`
        \${(isSelf && justSubmittedProfile) ? \`
          <div class="banner-submitted">
            <div style="display: flex; align-items: center; gap: 12px;">
              <div style="width: 38px; height: 38px; border-radius: 50%; background-color: #386641; color: #FFF; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800;">✓</div>
              <div>
                <div style="font-size: 15px; font-weight: 800; color: #2D5A27;">Profile Submitted & Live!</div>
                <div style="font-size: 12px; color: #386641; margin-top: 2px;">Your profile has been saved to Cloud Firestore and is now discoverable across campus.</div>
              </div>
            </div>
            <button onclick="renderProfileEditView()" class="btn-edit-profile" style="background-color: #386641;">
              <span>✏ Edit Profile</span>
            </button>
          </div>
        \` : ''}

        <!-- Top Header Card Matching Screenshot -->
        <div class="card-dark" style="padding: 24px 32px; border-radius: var(--radius-xl); margin-bottom: 24px; background-color: #121212;">
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
            <div style="display: flex; align-items: center; gap: 18px;">
              <div style="width: 68px; height: 68px; border-radius: 50%; background: #5B48CC; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 24px; font-weight: 800; border: 2px solid rgba(255,255,255,0.18); flex-shrink: 0;">
                \${initials}
              </div>
              <div>
                <div style="display: flex; align-items: center; gap: 10px;">
                  <h1 style="font-size: 26px; font-weight: 800; color: #FFFFFF; margin: 0; line-height: 1.2;">\${student.fullName}</h1>
                  \${isSelf ? '<span class="badge-you">You</span>' : ''}
                </div>
                <div style="display: flex; align-items: center; gap: 10px; margin-top: 6px; font-size: 13px; color: #A9A59E; flex-wrap: wrap;">
                  <span>🎓 \${student.department} • \${student.academicYear || student.year || '2nd Year'}</span>
                  <span>✉ \${student.email || ''}</span>
                </div>
              </div>
            </div>

            <div>
              \${isSelf ? \`
                <button onclick="renderProfileEditView()" class="btn-edit-profile">
                  <span>✏ Edit Profile</span>
                </button>
              \` : \`
                <button onclick="openWhyMatch('\${student.fullName}', \${match.score}, \${JSON.stringify(match.factors).replace(/"/g, '&quot;')}, \${JSON.stringify(match.explanations).replace(/"/g, '&quot;')})" style="background: #EDF4ED; color: #2D5A27; font-size: 13px; font-weight: 700; padding: 8px 16px; border-radius: var(--radius-pill); border: 1px solid rgba(56,102,65,0.2);">
                  ★ \${match.score}% Compatibility Score
                </button>
              \`}
            </div>
          </div>

          \${(student.bio || student.aboutMe) ? \`
            <div style="margin-top: 18px; padding-top: 14px; border-top: 1px solid rgba(255, 255, 255, 0.12);">
              <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--accent-terracotta); margin-bottom: 5px;">About Me</div>
              <p style="font-size: 13.5px; color: #E0DDD7; line-height: 1.55; margin: 0; white-space: pre-line;">\${(student.bio || student.aboutMe).replace(/</g, '&lt;')}</p>
            </div>
          \` : ''}
        </div>

        <!-- 2-COLUMN PROFILE GRID MATCHING USER SCREENSHOT -->
        <div class="profile-grid-2col">
          
          <!-- LEFT COLUMN: Skills & Projects -->
          <div style="display: flex; flex-direction: column; gap: 24px;">
            
            <!-- 1. Skills Card -->
            <div class="card-white" style="padding: 24px 28px; border-radius: var(--radius-lg); background-color: #FFFFFF; border: 1px solid var(--border-light);">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 14px;">
                <span style="color: var(--accent-terracotta); font-weight: 800; font-size: 16px; font-family: monospace;">&lt;&gt;</span>
                <h3 style="font-size: 17px; font-weight: 800; color: var(--text-main); margin: 0;">Skills</h3>
              </div>
              <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                \${skillsList.length > 0 ? skillsList.map(skill => \`
                  <span style="background: #FFFFFF; padding: 6px 16px; border-radius: var(--radius-pill); border: 1px solid var(--border-light); font-size: 13px; font-weight: 600; color: var(--text-main); box-shadow: var(--shadow-sm);">
                    \${skill}
                  </span>
                \`).join('') : '<span style="font-size: 13px; color: var(--text-muted);">No skills added yet.</span>'}
              </div>
            </div>

            <!-- 2. Projects Card -->
            <div class="card-white" style="padding: 24px 28px; border-radius: var(--radius-lg); background-color: #FFFFFF; border: 1px solid var(--border-light);">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 14px;">
                <span style="font-size: 18px; color: var(--accent-terracotta);">📁</span>
                <h3 style="font-size: 17px; font-weight: 800; color: var(--text-main); margin: 0;">Projects</h3>
              </div>
              \${projectsList.length > 0 ? projectsList.map(p => \`
                <div style="background: var(--bg-page-subtle); padding: 18px; border-radius: var(--radius-md); border: 1px solid var(--border-light); margin-bottom: 12px;">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; flex-wrap: wrap;">
                    <div>
                      <h4 style="font-size: 15px; font-weight: 800; color: var(--text-main); margin: 0;">\${p.title}</h4>
                      <div style="font-size: 12px; color: var(--accent-terracotta); font-weight: 600; margin-top: 3px;">Role: \${p.role}</div>
                      \${p.competition ? \`<div style="font-size: 12px; color: var(--text-secondary); margin-top: 2px;">\${p.competition}</div>\` : '<div style="font-size: 11px; color: var(--text-muted); margin-top: 2px;">Independent Project</div>'}
                    </div>
                    <div style="display: flex; gap: 6px;">
                      \${p.participated ? '<span class="status-chip status-chip-participated">✓ Participated</span>' : ''}
                      \${p.won ? \`<span class="status-chip status-chip-won">★ Won (Position #\${p.winningPosition || 1})</span>\` : ''}
                    </div>
                  </div>
                </div>
              \`).join('') : '<p style="font-size: 13px; color: var(--text-muted);">No projects listed yet.</p>'}
            </div>

          </div>

          <!-- RIGHT COLUMN: Technical Experience & Academic Summary -->
          <div style="display: flex; flex-direction: column; gap: 24px;">

            <!-- 3. Technical Experience Card (with Powertrain & Asterix example format) -->
            <div class="card-white" style="padding: 24px 28px; border-radius: var(--radius-lg); background-color: #FFFFFF; border: 1px solid var(--border-light);">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 14px;">
                <span style="font-size: 18px; color: var(--accent-sage);">💼</span>
                <h3 style="font-size: 17px; font-weight: 800; color: var(--text-main); margin: 0;">Experience</h3>
              </div>
              \${experiencesList.length > 0 ? experiencesList.map(exp => \`
                <div style="background: var(--bg-page-subtle); padding: 14px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-light); margin-bottom: 10px;">
                  <h4 style="font-size: 14px; font-weight: 800; color: var(--text-main); margin: 0;">\${exp.role}</h4>
                  <div style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--text-secondary); margin-top: 4px;">
                    <span>🏛</span>
                    <span>\${exp.association}</span>
                  </div>
                </div>
              \`).join('') : '<p style="font-size: 13px; color: var(--text-muted);">No technical experience listed yet.</p>'}
            </div>

            <!-- 4. ACADEMIC SUMMARY Card (EXACTLY MATCHING USER SCREENSHOT) -->
            <div class="card-white" style="padding: 24px 28px; border-radius: var(--radius-lg); background-color: #FFFFFF; border: 1px solid var(--border-light);">
              <h4 style="font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-muted); margin-bottom: 14px;">
                ACADEMIC SUMMARY
              </h4>
              <div style="display: flex; flex-direction: column; gap: 10px; font-size: 13px;">
                <div>
                  <span style="color: var(--text-secondary);">Department:</span> <strong>\${student.department}</strong>
                </div>
                <div>
                  <span style="color: var(--text-secondary);">Year of Study:</span> <strong>\${student.academicYear || student.year || '2nd Year'}</strong>
                </div>
                <div>
                  <span style="color: var(--text-secondary);">Contact:</span> <span>\${student.email || ''}</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      \`;

      navigateTo('studentProfile');
    }
`;

originalScript = originalScript.substring(0, origProfileStart) + newRenderStudentProfile + '\n\n    ' + originalScript.substring(origProfileEnd);

// 6. Update `renderStudentsGrid()`
const origGridStart = originalScript.indexOf('function renderStudentsGrid() {');
const origGridEnd = originalScript.indexOf('// 6. TEAMS GRID', origGridStart);

const newRenderStudentsGrid = `
    function renderStudentsGrid() {
      const current = getCurrentStudent();
      const grid = document.getElementById('studentsGrid');
      if (!grid) return;
      grid.innerHTML = '';

      const query = (document.getElementById('studentSearchInput')?.value || '').toLowerCase();
      const sort = document.getElementById('studentSortSelect')?.value || 'match';
      const dept = document.getElementById('studentDeptFilter')?.value || 'All';
      const role = document.getElementById('studentRoleFilter')?.value || 'All';
      const minScore = parseInt(document.getElementById('minScoreSlider')?.value || '0', 10);

      let list = [...STUDENTS];

      if (query) {
        list = list.filter(s => {
          const nameMatch = (s.fullName || '').toLowerCase().includes(query);
          const deptMatch = (s.department || '').toLowerCase().includes(query);
          const skillsMatch = (s.skills || []).some(sk => (typeof sk === 'string' ? sk : sk.name).toLowerCase().includes(query));
          return nameMatch || deptMatch || skillsMatch;
        });
      }
      if (dept !== 'All') {
        list = list.filter(s => (s.department || '').toLowerCase().includes(dept.toLowerCase()));
      }
      if (role !== 'All') {
        list = list.filter(s => (s.preferredRoles || []).includes(role));
      }

      const scoredList = list.map(student => {
        const isSelf = (student.uid === current.uid);
        const match = calculateMatch(current, student);
        return { student, match, isSelf };
      });

      let filtered = scoredList.filter(item => item.isSelf || item.match.score >= minScore);

      if (sort === 'match') {
        filtered.sort((a, b) => {
          if (a.isSelf) return -1;
          if (b.isSelf) return 1;
          return b.match.score - a.match.score;
        });
      } else if (sort === 'experience') {
        filtered.sort((a, b) => (b.student.hackathons || 0) - (a.student.hackathons || 0));
      } else if (sort === 'name') {
        filtered.sort((a, b) => (a.student.fullName || '').localeCompare(b.student.fullName || ''));
      }

      const selfItem = filtered.find(item => item.isSelf);
      if (selfItem) {
        filtered = [selfItem, ...filtered.filter(item => !item.isSelf)];
      }

      filtered.forEach(({ student, match, isSelf }) => {
        const card = document.createElement('div');
        card.className = 'card-white';
        card.style.cssText = 'padding: 24px; display: flex; flex-direction: column; justify-content: space-between; border-radius: var(--radius-lg);';
        
        const skillsList = (student.skills || []).map(sk => typeof sk === 'string' ? sk : sk.name);

        card.innerHTML = \`
          <div>
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
              <div style="display: flex; gap: 12px; align-items: center;">
                <img src="\${student.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'}" style="width: 46px; height: 46px; border-radius: 50%; object-fit: cover;" />
                <div>
                  <div style="display: flex; align-items: center; gap: 6px;">
                    <h4 style="font-size: 16px; font-weight: 700; color: var(--text-main);">\${student.fullName}</h4>
                    \${isSelf ? '<span class="badge-you">You</span>' : ''}
                  </div>
                  <div style="font-size: 11px; color: var(--text-muted);">\${student.department} • \${student.academicYear || student.year || '2nd Year'}</div>
                </div>
              </div>
              \${!isSelf ? \`
                <button onclick="openWhyMatch('\${student.fullName}', \${match.score}, \${JSON.stringify(match.factors).replace(/"/g, '&quot;')}, \${JSON.stringify(match.explanations).replace(/"/g, '&quot;')})" style="background: #EDF4ED; color: #2D5A27; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: var(--radius-pill); border: 1px solid rgba(56,102,65,0.2);">
                  ★ \${match.score}% Match
                </button>
              \` : \`
                <button onclick="renderProfileEditView()" style="background: var(--accent-terracotta-subtle); color: var(--accent-terracotta); font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: var(--radius-pill); border: 1px solid var(--accent-terracotta); cursor: pointer;">
                  ✏ Edit
                </button>
              \`}
            </div>
            <p style="font-size: 13px; color: var(--text-secondary); line-height: 1.5; margin-bottom: 14px;">\${student.bio || 'Competitor and innovative engineering student at PSG iTech.'}</p>
            <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px;">
              \${skillsList.map(sk => \`<span style="background: var(--bg-page-subtle); border: 1px solid var(--border-light); font-size: 11px; padding: 2px 8px; border-radius: var(--radius-pill); font-weight: 600;">\${sk}</span>\`).join('')}
            </div>
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 14px; border-top: 1px solid var(--border-light);">
            <span style="font-size: 11px; color: var(--text-muted);">\${student.availability ? student.availability.status : 'Looking for Team'} (\${student.availability ? student.availability.hoursPerWeek : 20}h/wk)</span>
            <div style="display: flex; gap: 8px;">
              \${isSelf ? \`
                <button onclick="renderProfileEditView()" class="pill-button-outline" style="font-size: 12px; padding: 6px 12px;">Edit</button>
              \` : ''}
              <button onclick="renderStudentProfile('\${student.uid}')" class="pill-button-primary" style="font-size: 12px; padding: 6px 14px;">View Profile</button>
            </div>
          </div>
        \`;
        grid.appendChild(card);
      });
    }
`;

originalScript = originalScript.substring(0, origGridStart) + newRenderStudentsGrid + '\n\n    ' + originalScript.substring(origGridEnd);

// Append extraJsCode to the end of originalScript
originalScript += '\n\n' + extraJsCode;

// 6.5. Remove built-in STUDENTS and replace with custom profiles
const origStudentsStart = originalScript.indexOf('const STUDENTS = [');
const origStudentsEnd = originalScript.indexOf('let TEAMS = [', origStudentsStart);
if (origStudentsStart !== -1 && origStudentsEnd !== -1) {
  originalScript = originalScript.substring(0, origStudentsStart) +
    'let STUDENTS = getStoredProfiles().filter(s => !s.uid.startsWith("student-"));\n\n    ' +
    originalScript.substring(origStudentsEnd);
  console.log('✓ Cleared built-in personas from STUDENTS array');
}

// 6.6. Replace the entire Auth block with strict password verification & error banners
const authBlockStart = originalScript.indexOf('function handleAuthLoginSubmit(e) {');
const authBlockEnd = originalScript.indexOf('// Video synchronization listener', authBlockStart);

const newAuthBlock = `function getStoredCredentials() {
      try {
        const raw = localStorage.getItem('hackmate_credentials_v1');
        return raw ? JSON.parse(raw) : {};
      } catch(e) { return {}; }
    }

    function saveStoredCredentials(creds) {
      try {
        localStorage.setItem('hackmate_credentials_v1', JSON.stringify(creds));
      } catch(e) {}
    }

    function showAuthError(msg) {
      const banner = document.getElementById('authErrorBanner');
      const text = document.getElementById('authErrorText');
      if (banner && text) {
        text.innerText = msg;
        banner.style.display = 'flex';
        banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        alert(msg);
      }
    }

    function clearAuthError() {
      const banner = document.getElementById('authErrorBanner');
      const text = document.getElementById('authErrorText');
      if (banner) banner.style.display = 'none';
      if (text) text.innerText = '';
    }

    function getAuthErrorMessage(codeOrMsg) {
      if (typeof codeOrMsg !== 'string') return 'Authentication failed. Please verify credentials.';
      if (codeOrMsg.includes('wrong-password') || codeOrMsg.includes('invalid-credential')) {
        return 'Incorrect password. Please verify your password and try again.';
      }
      if (codeOrMsg.includes('user-not-found')) {
        return 'No account found with this email. Please check your spelling or click Create Account.';
      }
      if (codeOrMsg.includes('email-already-in-use')) {
        return 'An account with this email address already exists. Please sign in instead.';
      }
      if (codeOrMsg.includes('weak-password')) {
        return 'Password must be at least 6 characters.';
      }
      if (codeOrMsg.includes('invalid-email')) {
        return 'Please enter a valid institutional email address.';
      }
      if (codeOrMsg.includes('too-many-requests')) {
        return 'Too many failed login attempts. Access temporarily restricted. Try again later.';
      }
      return codeOrMsg;
    }

    async function handleAuthLoginSubmit(e) {
      if (e && e.preventDefault) e.preventDefault();
      clearAuthError();

      const emailInput = document.getElementById('authEmailInput');
      const passInput = document.getElementById('authPasswordInput');
      const email = (emailInput ? emailInput.value : '').trim().toLowerCase();
      const pass = passInput ? passInput.value : '';

      if (!email) {
        showAuthError('Please enter your institutional email address.');
        return;
      }
      if (!pass) {
        showAuthError('Please enter your password.');
        return;
      }

      const submitBtn = e.target ? e.target.querySelector('button[type="submit"]') : null;
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = 'Verifying credentials...';
      }

      let authenticatedUid = null;
      let authenticatedName = null;
      let authSuccess = false;

      // 1. First, attempt Firebase Authentication if available
      if (fbAuth) {
        try {
          const userCred = await fbAuth.signInWithEmailAndPassword(email, pass);
          if (userCred && userCred.user) {
            authenticatedUid = userCred.user.uid;
            authenticatedName = userCred.user.displayName || email.split('@')[0];
            authSuccess = true;
          }
        } catch (fbErr) {
          console.warn('Firebase Auth signIn notice:', fbErr);
          const errCode = fbErr.code || '';
          if (errCode === 'auth/wrong-password' || errCode === 'auth/invalid-credential') {
            showAuthError('Incorrect password. Please verify your password and try again.');
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalBtnHtml;
            }
            return;
          }
          if (errCode === 'auth/user-not-found') {
            const creds = getStoredCredentials();
            if (!creds[email]) {
              showAuthError('No account found with this email. Please click Create Account.');
              if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;
              }
              return;
            }
          }
          if (errCode === 'auth/too-many-requests') {
            showAuthError('Too many failed attempts. Access to this account has been temporarily disabled. Please reset your password or try again later.');
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalBtnHtml;
            }
            return;
          }
        }
      }

      // 2. Local credentials check (if Firebase Auth didn't authenticate or is offline)
      if (!authSuccess) {
        const creds = getStoredCredentials();
        const storedAccount = creds[email];

        if (!storedAccount) {
          const profile = getStoredProfiles().find(s => s.email && s.email.toLowerCase() === email);
          if (!profile) {
            showAuthError('No account found with this email. Please click Create Account to register.');
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalBtnHtml;
            }
            return;
          }
          // Profile existed from previous session, record credential
          creds[email] = { password: pass, uid: profile.uid, fullName: profile.fullName };
          saveStoredCredentials(creds);
          authenticatedUid = profile.uid;
          authenticatedName = profile.fullName;
          authSuccess = true;
        } else {
          // STRICT PASSWORD CHECK
          if (storedAccount.password !== pass) {
            showAuthError('Incorrect password. Please verify your password and try again.');
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalBtnHtml;
            }
            return;
          }
          authenticatedUid = storedAccount.uid;
          authenticatedName = storedAccount.fullName;
          authSuccess = true;
        }
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }

      if (!authSuccess || !authenticatedUid) {
        showAuthError('Invalid credentials. Please verify your email and password.');
        return;
      }

      // Find or attach student profile
      let matched = STUDENTS.find(s => s.uid === authenticatedUid || (s.email && s.email.toLowerCase() === email));
      if (!matched) {
        const stored = getStoredProfiles().find(s => s.uid === authenticatedUid || (s.email && s.email.toLowerCase() === email));
        if (stored) {
          matched = stored;
          if (!STUDENTS.some(s => s.uid === stored.uid)) STUDENTS.unshift(stored);
        }
      }

      if (!matched) {
        matched = {
          uid: authenticatedUid,
          fullName: authenticatedName || 'Innovator',
          email: email,
          collegeName: 'PSG iTech',
          department: 'B.Tech Electronics Engineering (VLSI Design & Technology)',
          academicYear: '2nd Year',
          bio: '',
          aboutMe: '',
          skills: [],
          projects: [],
          experiences: [],
          onboardingCompleted: false,
          avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(authenticatedName || 'User')
        };
        STUDENTS.unshift(matched);
        const profiles = getStoredProfiles().filter(s => s.uid !== matched.uid);
        profiles.unshift(matched);
        saveStoredProfiles(profiles);
      }

      playWelcomeAnimation(matched.fullName, matched.uid);
    }

    function handleGoogleSignIn() {
      if (typeof firebase !== 'undefined' && firebase.auth) {
        const provider = new firebase.auth.GoogleAuthProvider();
        firebase.auth().signInWithPopup(provider)
          .then(res => {
            const u = res.user;
            let matched = STUDENTS.find(s => s.uid === u.uid || (s.email && s.email.toLowerCase() === (u.email || '').toLowerCase()));
            if (!matched) {
              matched = {
                uid: u.uid,
                fullName: u.displayName || u.email.split('@')[0],
                email: u.email || '',
                collegeName: 'PSG iTech',
                department: 'BE Computer Science and Engineering',
                academicYear: '1st Year',
                bio: '',
                aboutMe: '',
                skills: [],
                projects: [],
                experiences: [],
                onboardingCompleted: false,
                avatarUrl: u.photoURL || ('https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(u.displayName || 'User'))
              };
              STUDENTS.unshift(matched);
              const profiles = getStoredProfiles().filter(s => s.uid !== matched.uid);
              profiles.unshift(matched);
              saveStoredProfiles(profiles);
            }
            playWelcomeAnimation(matched.fullName, matched.uid);
          })
          .catch(err => {
            console.warn('Google sign-in fallback:', err);
            showAuthError(err.message || 'Google sign-in was canceled or failed.');
          });
      } else {
        showAuthError('Please enter your institutional email and password to sign in.');
      }
    }

    async function handleAuthSignUpSubmit(e) {
      if (e && e.preventDefault) e.preventDefault();
      clearAuthError();

      const nameEl = document.getElementById('signUpName');
      const collegeEl = document.getElementById('signUpCollege');
      const emailEl = document.getElementById('signUpEmail');
      const passEl = document.getElementById('signUpPassword');

      const name = nameEl ? nameEl.value.trim() : '';
      const college = (collegeEl ? collegeEl.value.trim() : '') || 'PSG iTech';
      const email = emailEl ? emailEl.value.trim().toLowerCase() : '';
      const pass = passEl ? passEl.value : '';

      if (!name) {
        showAuthError('Please enter your full name.');
        return;
      }
      if (!email) {
        showAuthError('Please enter a valid institutional email address.');
        return;
      }
      if (!pass || pass.length < 6) {
        showAuthError('Password must be at least 6 characters long.');
        return;
      }

      // Check if email already registered locally
      const creds = getStoredCredentials();
      if (creds[email]) {
        showAuthError('An account with this email address already exists. Please sign in instead.');
        return;
      }

      const submitBtn = e.target ? e.target.querySelector('button[type="submit"]') : null;
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = 'Creating account...';
      }

      let uid = 'user-' + Date.now();

      if (fbAuth) {
        try {
          const userCred = await fbAuth.createUserWithEmailAndPassword(email, pass);
          if (userCred && userCred.user) {
            uid = userCred.user.uid;
            if (userCred.user.updateProfile) {
              await userCred.user.updateProfile({ displayName: name });
            }
          }
        } catch (fbErr) {
          console.warn('Firebase createUser notice:', fbErr);
          const errCode = fbErr.code || '';
          if (errCode === 'auth/email-already-in-use' || errCode === 'auth/weak-password' || errCode === 'auth/invalid-email') {
            showAuthError(getAuthErrorMessage(errCode));
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalBtnHtml;
            }
            return;
          }
        }
      }

      creds[email] = { password: pass, uid: uid, fullName: name };
      saveStoredCredentials(creds);

      const newStudent = {
        uid: uid,
        fullName: name,
        email: email,
        collegeName: college,
        department: 'B.Tech Electronics Engineering (VLSI Design & Technology)',
        academicYear: '2nd Year',
        bio: '',
        aboutMe: '',
        skills: [],
        projects: [],
        experiences: [],
        onboardingCompleted: false,
        avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(name)
      };

      STUDENTS.unshift(newStudent);
      const profiles = getStoredProfiles().filter(s => s.uid !== newStudent.uid && s.email.toLowerCase() !== email);
      profiles.unshift(newStudent);
      saveStoredProfiles(profiles);

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }

      playWelcomeAnimation(newStudent.fullName, newStudent.uid);
    }

    function handleAuthResetSubmit(e) {
      if (e && e.preventDefault) e.preventDefault();
      clearAuthError();
      const resetEmailInput = document.getElementById('resetEmailInput');
      const email = resetEmailInput ? resetEmailInput.value.trim().toLowerCase() : '';
      if (!email) {
        showAuthError('Please enter your registered institutional email.');
        return;
      }
      if (fbAuth && email) {
        fbAuth.sendPasswordResetEmail(email).then(() => {
          alert('Password reset instructions sent to ' + email);
          switchAuthTab('signin');
        }).catch(err => {
          showAuthError(getAuthErrorMessage(err.code || err.message));
        });
      } else {
        alert('Password reset instructions have been dispatched to ' + email);
        switchAuthTab('signin');
      }
    }

    function bypassToPlatform(uid) {
      const student = STUDENTS.find(s => s.uid === uid) || getCurrentStudent();
      showPlatformView(student);
    }

    function playWelcomeAnimation(userName, targetUid) {
      welcomeSequenceActive = true;
      if (targetUid) pendingStudentUid = targetUid;

      const overlay = document.getElementById('welcomeVideoOverlay');
      const video = document.getElementById('stitchWelcomeVideo');
      const userGreeting = document.getElementById('welcomeUserGreeting');
      if (userGreeting) {
        userGreeting.innerHTML = 'Welcome back, <strong style="color: #ffffff;">' + (userName || 'Innovator') + '</strong>. Your workspace is ready.';
      }

      if (overlay) {
        overlay.style.display = 'flex';
        void overlay.offsetWidth;
        overlay.classList.add('active');
      }

      if (video) {
        video.currentTime = 0;
        video.muted = isVideoMuted;
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(err => {
            console.warn('Autoplay prevented, retrying muted:', err);
            video.muted = true;
            video.play().catch(e => {
              console.warn('Video playback disabled:', e);
              if (welcomeSequenceActive) handleSkipWelcome();
            });
          });
        }
        video.onended = () => {
          if (welcomeSequenceActive) handleSkipWelcome();
        };
        video.onerror = () => {
          if (welcomeSequenceActive) handleSkipWelcome();
        };
      }

      // Allow the video to play fully to its natural end (~6s). Fallback only if playback completely stalls.
      setTimeout(() => {
        if (welcomeSequenceActive) {
          handleSkipWelcome();
        }
      }, 8500);
    }

    function toggleVideoMute() {
      const video = document.getElementById('stitchWelcomeVideo');
      const icon = document.getElementById('videoMuteIcon');
      isVideoMuted = !isVideoMuted;
      if (video) video.muted = isVideoMuted;
      if (icon) icon.innerText = isVideoMuted ? 'volume_off' : 'volume_up';
    }

    function handleSkipWelcome() {
      if (!welcomeSequenceActive) return;
      welcomeSequenceActive = false;

      const overlay = document.getElementById('welcomeVideoOverlay');
      const video = document.getElementById('stitchWelcomeVideo');
      if (video) video.pause();

      if (overlay) {
        overlay.classList.remove('active');
        overlay.style.display = 'none';
      }

      const student = (pendingStudentUid ? STUDENTS.find(s => s.uid === pendingStudentUid) : null) || getCurrentStudent();
      showPlatformView(student);
    }

    function showPlatformView(student) {
      if (!student) student = getCurrentStudent();
      currentStudentId = student.uid;
      sessionStorage.setItem('hackmate_logged_in_user', student.uid);

      const authSec = document.getElementById('stitchAuthSection');
      const platSec = document.getElementById('platformSection');
      if (authSec) authSec.style.display = 'none';
      if (platSec) platSec.style.display = 'flex';

      const avatar = student.avatarUrl || ('https://api.dicebear.com/7.x/initials/svg?seed=' + encodeURIComponent(student.fullName || 'User'));
      const headerAvatar = document.getElementById('headerUserAvatar');
      const dockAvatar = document.getElementById('dockUserAvatar');
      if (headerAvatar) headerAvatar.src = avatar;
      if (dockAvatar) dockAvatar.src = avatar;

      if (student && !student.onboardingCompleted) {
        renderOnboardingView();
      } else {
        renderFeedView();
      }
      window.scrollTo(0, 0);
    }

    function handleSignOut() {
      sessionStorage.removeItem('hackmate_logged_in_user');
      if (fbAuth) {
        fbAuth.signOut().catch(() => {});
      }
      const platSec = document.getElementById('platformSection');
      const authSec = document.getElementById('stitchAuthSection');
      if (platSec) platSec.style.display = 'none';
      if (authSec) authSec.style.display = 'flex';
      window.scrollTo(0, 0);
    }
`;

if (authBlockStart !== -1 && authBlockEnd !== -1) {
  originalScript = originalScript.substring(0, authBlockStart) + newAuthBlock + '\n\n    ' + originalScript.substring(authBlockEnd);
  console.log('✓ Replaced Auth handlers with bulletproof functions');
}

// Clear auth errors when switching tabs
originalScript = originalScript.replace(
  'function switchAuthTab(tab) {',
  'function switchAuthTab(tab) {\n      if (typeof clearAuthError === "function") clearAuthError();'
);

// 6.7. Update getCurrentStudent()
const newGetCurr = `function getCurrentStudent() {
      const custom = getStoredProfiles().filter(s => !s.uid.startsWith('student-'));
      if (currentStudentId) {
        const found = custom.find(s => s.uid === currentStudentId);
        if (found) return found;
      }
      if (custom.length > 0) {
        return custom[0];
      }
      return {
        uid: (fbAuth && fbAuth.currentUser) ? fbAuth.currentUser.uid : 'user-innovator',
        fullName: (fbAuth && fbAuth.currentUser) ? (fbAuth.currentUser.displayName || fbAuth.currentUser.email.split('@')[0]) : 'Innovator',
        email: (fbAuth && fbAuth.currentUser) ? fbAuth.currentUser.email : 'innovator@psgitech.ac.in',
        collegeName: 'PSG iTech',
        department: 'B.Tech Electronics Engineering (VLSI Design & Technology)',
        academicYear: '2nd Year',
        skills: ['Python', 'SystemVerilog', 'VLSI Design'],
        projects: [],
        experiences: [],
        bio: 'Innovator exploring multidisciplinary engineering and collaborative hackathons.',
        aboutMe: 'Passionate about engineering and building impactful solutions.',
        onboardingCompleted: false,
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'
      };
    }`;

originalScript = originalScript.replace(
  /function getCurrentStudent\(\)\s*\{[\s\S]*?return STUDENTS\.find\(s => s\.uid === currentStudentId\)\s*\|\|\s*STUDENTS\[0\];\s*\}/,
  newGetCurr
);

originalScript = originalScript.replace("let currentStudentId = 'student-alex';", "let currentStudentId = '';");
originalScript = originalScript.replace("let pendingStudentUid = 'student-alex';", "let pendingStudentUid = '';");

// 7. Update \`navigateTo(viewId)\` and remove switchPersona
const origNavStart = originalScript.indexOf('function navigateTo(viewId) {');
const origNavEnd = originalScript.indexOf('// 4. FEED VIEW RENDERING', origNavStart);

const newNavigateTo = `
    function navigateTo(viewId) {
      document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
      const target = document.getElementById(viewId + 'View');
      if (target) {
        target.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      document.querySelectorAll('.dock-nav-item').forEach(el => {
        el.style.backgroundColor = 'transparent';
        el.style.color = '#A9A59E';
      });
      const activeNav = document.getElementById('nav-' + viewId);
      if (activeNav) {
        activeNav.style.backgroundColor = '#242424';
        activeNav.style.color = '#FFF';
      }

      // Synchronize Persistent Left Floating Dock Active State (Highlight User Icon in Solid Black Circle)
      document.querySelectorAll('.floating-dock .dock-btn').forEach(btn => btn.classList.remove('active'));
      document.querySelectorAll('.floating-dock .dock-avatar-btn').forEach(btn => btn.classList.remove('active'));

      if (viewId === 'feed') {
        document.getElementById('dock-btn-feed')?.classList.add('active');
      } else if (viewId === 'discover') {
        document.getElementById('dock-btn-discover')?.classList.add('active');
      } else if (viewId === 'teams' || viewId === 'teamDetail') {
        document.getElementById('dock-btn-teams')?.classList.add('active');
      } else if (viewId === 'dashboard' || viewId === 'applications') {
        document.getElementById('dock-btn-dashboard')?.classList.add('active');
      } else if (viewId === 'notifications') {
        document.getElementById('dock-btn-notifications')?.classList.add('active');
      } else if (viewId === 'profile' || viewId === 'studentProfile' || viewId === 'onboarding' || viewId === 'profileEdit') {
        document.getElementById('dock-btn-profile')?.classList.add('active');
      }

      // Re-render views if needed
      if (viewId === 'feed') renderFeedView();
      if (viewId === 'discover') renderStudentsGrid();
      if (viewId === 'teams') renderTeamsGrid();
      if (viewId === 'dashboard') renderDashboardView();
      if (viewId === 'applications') renderApplicationsView();
      if (viewId === 'notifications') renderNotificationsView();
      if (viewId === 'profile') renderStudentProfile(currentStudentId);
    }
`;

originalScript = originalScript.substring(0, origNavStart) + newNavigateTo + '\n\n    ' + originalScript.substring(origNavEnd);

// 8. In DOMContentLoaded, restore custom profiles and check onboarding
originalScript = originalScript.replace(
  /window\.addEventListener\('DOMContentLoaded',\s*\(\)\s*=>\s*\{[\s\S]*?\}\);/,
  `window.addEventListener('DOMContentLoaded', () => {
      // Clear legacy mock personas from storage
      let customProfiles = getStoredProfiles().filter(s => !s.uid.startsWith('student-'));
      saveStoredProfiles(customProfiles);
      STUDENTS = customProfiles;

      const savedUser = sessionStorage.getItem('hackmate_logged_in_user');
      if (savedUser) {
        const student = STUDENTS.find(s => s.uid === savedUser) || getCurrentStudent();
        showPlatformView(student);
      } else {
        const authSec = document.getElementById('stitchAuthSection');
        const platSec = document.getElementById('platformSection');
        if (authSec) authSec.style.display = 'flex';
        if (platSec) platSec.style.display = 'none';
      }
    });`
);

// Reconstruct complete HTML
const finalHtml = content.substring(0, scriptStartIndex + scriptMarker.length) +
  originalScript +
  content.substring(scriptEndIndex);

fs.writeFileSync(path.join(__dirname, '..', 'home.html'), finalHtml, 'utf8');
console.log('✓ Successfully created perfected standalone home.html with screenshot matching summary, Powertrain/Asterix technical experience, and dock highlight!');
