import re

# 1. Update home.html
with open('home.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Update .stitch-input CSS
old_stitch_input_css = '''.stitch-input {
      width: 100%;
      height: 42px;
      padding: 0 14px;
      background-color: #f5f4ec;
      border: 1px solid #e4e3db;
      border-radius: 4px;
      font-size: 13px;
      color: #1b1c17;
      transition: border-color 0.15s ease, background-color 0.15s ease;
    }
    .stitch-input:focus {
      outline: none;
      border-color: #ad2b19;
      background-color: #ffffff;
      box-shadow: 0 0 0 1px #ad2b19;
    }'''

new_stitch_input_css = '''.stitch-input {
      width: 100%;
      height: 44px;
      padding: 0 14px;
      background-color: #ffffff;
      border: 1px solid #8d706b;
      border-radius: 4px;
      font-size: 14px;
      color: #1b1c17;
      box-sizing: border-box;
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
    }
    .stitch-input::placeholder {
      color: #77746d;
      font-size: 14px;
      opacity: 0.85;
    }
    .stitch-input:focus {
      outline: none;
      border-color: #ad2b19;
      background-color: #ffffff;
      box-shadow: 0 0 0 1px #ad2b19;
    }'''

if old_stitch_input_css in html:
    html = html.replace(old_stitch_input_css, new_stitch_input_css)
    print("Updated .stitch-input CSS in home.html")
else:
    print("WARNING: old_stitch_input_css not found")

# Update Sign In form in home.html:
old_signin_form = '''            <!-- Email Form -->
            <form onsubmit="handleAuthLoginSubmit(event)" style="display: flex; flex-direction: column; gap: 12px;">
              <div>
                <label style="display: block; font-size: 11px; font-weight: 500; color: #1b1c17; margin-bottom: 4px;">
                  University or Personal Email
                </label>
                <input type="email" id="authEmailInput" required value="alex.rivera@stanford.edu" class="stitch-input" placeholder="name@university.edu" />
              </div>

              <div>
                <label style="display: block; font-size: 11px; font-weight: 500; color: #1b1c17; margin-bottom: 4px;">
                  Password
                </label>
                <div style="position: relative;">
                  <input type="password" id="authPasswordInput" required value="Innovate2026!" class="stitch-input" style="padding-right: 40px;" placeholder="••••••••••••" />
                  <button type="button" onclick="togglePasswordVisibility()" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); color: #5e5e5c; display: flex; align-items: center; background: none; border: none; cursor: pointer;">
                    <span id="passwordEyeIcon" class="material-symbols-outlined" style="font-size: 18px;">visibility</span>
                  </button>
                </div>
              </div>

              <div style="display: flex; align-items: center; justify-content: space-between; font-size: 12px; margin-top: 2px;">
                <label style="display: flex; align-items: center; gap: 6px; cursor: pointer; color: #5e5e5c;">
                  <input type="checkbox" checked style="accent-color: #ad2b19; border-radius: 2px;" />
                  <span>Remember for 30 days</span>
                </label>
                <button type="button" onclick="switchAuthTab('reset')" style="color: #ad2b19; font-weight: 500; border: none; background: none; cursor: pointer;">
                  Forgot password?
                </button>
              </div>

              <button type="submit" style="width: 100%; height: 42px; background-color: #1b1c17; color: #ffffff; font-size: 13px; font-weight: 500; border-radius: 4px; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; margin-top: 4px; border: none; transition: background-color 0.15s ease;">
                <span>Sign in</span>
                <span class="material-symbols-outlined" style="font-size: 16px;">arrow_forward</span>
              </button>
            </form>'''

new_signin_form = '''            <!-- Email Form (Detailing matched to xxxxxx@psgitech.ac.in) -->
            <form onsubmit="handleAuthLoginSubmit(event)" style="display: flex; flex-direction: column; gap: 14px;">
              <div>
                <label style="display: block; font-size: 13px; font-weight: 500; color: #1b1c17; margin-bottom: 6px;">
                  Email address
                </label>
                <input type="email" id="authEmailInput" required value="" class="stitch-input" placeholder="xxxxxx@psgitech.ac.in" />
              </div>

              <div>
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
                  <label style="font-size: 13px; font-weight: 500; color: #1b1c17;">
                    Password
                  </label>
                  <button type="button" onclick="switchAuthTab('reset')" style="font-size: 12px; color: #ad2b19; font-weight: 500; border: none; background: none; cursor: pointer;">
                    Forgot password?
                  </button>
                </div>
                <div style="position: relative;">
                  <input type="password" id="authPasswordInput" required value="" class="stitch-input" style="padding-right: 42px;" placeholder="••••••••••••" />
                  <button type="button" onclick="togglePasswordVisibility()" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); color: #5e5e5c; display: flex; align-items: center; background: none; border: none; cursor: pointer;" title="Toggle visibility">
                    <span id="passwordEyeIcon" class="material-symbols-outlined" style="font-size: 20px;">visibility</span>
                  </button>
                </div>
              </div>

              <div style="display: flex; align-items: center; justify-content: space-between; font-size: 13px; margin-top: 2px;">
                <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; color: #5e5e5c;">
                  <input type="checkbox" checked style="accent-color: #ad2b19; width: 16px; height: 16px; border-radius: 3px;" />
                  <span>Remember for 30 days</span>
                </label>
              </div>

              <button type="submit" style="width: 100%; height: 44px; background-color: #1b1c17; color: #ffffff; font-size: 13px; font-weight: 500; border-radius: 4px; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; margin-top: 4px; border: none; transition: background-color 0.15s ease;">
                <span>Sign in</span>
                <span class="material-symbols-outlined" style="font-size: 16px;">arrow_forward</span>
              </button>
            </form>'''

if old_signin_form in html:
    html = html.replace(old_signin_form, new_signin_form)
    print("Updated Sign In form in home.html")
else:
    print("WARNING: old_signin_form not found")

# Update Sign Up form in home.html to match Image 2:
old_signup_form = '''          <!-- TAB 2: CREATE ACCOUNT -->
          <div id="authViewSignUp" style="display: none; flex-direction: column; gap: 14px;">
            <div>
              <h2 style="font-size: 22px; font-weight: 600; color: #1b1c17; letter-spacing: -0.01em; line-height: 30px;">
                Create your builder account
              </h2>
              <p style="font-size: 13px; color: #5e5e5c; margin-top: 3px;">
                Join thousands of engineers, designers, and founders.
              </p>
            </div>
            <form onsubmit="handleAuthSignUpSubmit(event)" style="display: flex; flex-direction: column; gap: 12px;">
              <div>
                <label style="display: block; font-size: 11px; font-weight: 500; color: #1b1c17; margin-bottom: 4px;">Full Name</label>
                <input type="text" id="signUpName" required value="Riya Sen" class="stitch-input" placeholder="Riya Sen" />
              </div>
              <div>
                <label style="display: block; font-size: 11px; font-weight: 500; color: #1b1c17; margin-bottom: 4px;">University / College</label>
                <input type="text" id="signUpCollege" required value="Stanford University" class="stitch-input" placeholder="University" />
              </div>
              <div>
                <label style="display: block; font-size: 11px; font-weight: 500; color: #1b1c17; margin-bottom: 4px;">Email</label>
                <input type="email" id="signUpEmail" required value="riya.sen@stanford.edu" class="stitch-input" placeholder="name@university.edu" />
              </div>
              <div>
                <label style="display: block; font-size: 11px; font-weight: 500; color: #1b1c17; margin-bottom: 4px;">Password</label>
                <input type="password" id="signUpPassword" required value="Innovate2026!" class="stitch-input" placeholder="••••••••••••" />
              </div>
              <button type="submit" style="width: 100%; height: 42px; background-color: #1b1c17; color: #ffffff; font-size: 13px; font-weight: 500; border-radius: 4px; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; margin-top: 4px; border: none;">
                <span>Create account & enter HackMate</span>
                <span class="material-symbols-outlined" style="font-size: 16px;">arrow_forward</span>
              </button>
            </form>
          </div>'''

new_signup_form = '''          <!-- TAB 2: CREATE ACCOUNT (Exact 1:1 detailing matching Image 2) -->
          <div id="authViewSignUp" style="display: none; flex-direction: column; gap: 14px;">
            <div>
              <h2 style="font-size: 22px; font-weight: 600; color: #1b1c17; letter-spacing: -0.01em; line-height: 30px;">
                Create your builder account
              </h2>
              <p style="font-size: 13px; color: #5e5e5c; margin-top: 3px;">
                Join thousands of engineers, designers, and founders.
              </p>
            </div>

            <!-- Divider matching Image 2 -->
            <div style="position: relative; display: flex; align-items: center; justify-content: center; margin: 4px 0;">
              <div style="width: 100%; border-top: 1px solid #e4e3db;"></div>
              <span style="position: absolute; background-color: #fbf9f1; padding: 0 12px; font-size: 11px; font-family: 'JetBrains Mono', monospace; color: #5e5e5c; text-transform: uppercase; letter-spacing: 0.05em;">
                or sign up with email
              </span>
            </div>

            <form onsubmit="handleAuthSignUpSubmit(event)" style="display: flex; flex-direction: column; gap: 12px;">
              <div>
                <label style="display: block; font-size: 13px; font-weight: 500; color: #1b1c17; margin-bottom: 6px;">
                  Full Name
                </label>
                <input type="text" id="signUpName" required value="" class="stitch-input" placeholder="Riya" />
              </div>

              <div>
                <label style="display: block; font-size: 13px; font-weight: 500; color: #1b1c17; margin-bottom: 6px;">
                  Email address
                </label>
                <input type="email" id="signUpEmail" required value="" class="stitch-input" placeholder="xxxxxx@psgitech.ac.in" />
              </div>

              <div>
                <label style="display: block; font-size: 13px; font-weight: 500; color: #1b1c17; margin-bottom: 6px;">
                  Set Password
                </label>
                <div style="position: relative;">
                  <input type="password" id="signUpPassword" required value="" class="stitch-input" style="padding-right: 42px;" placeholder="Minimum 8 characters" oninput="updateSignUpPasswordStrength(this.value)" />
                  <button type="button" onclick="toggleSignUpPasswordVisibility()" style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); color: #5e5e5c; display: flex; align-items: center; background: none; border: none; cursor: pointer;" title="Toggle visibility">
                    <span id="signUpPasswordEyeIcon" class="material-symbols-outlined" style="font-size: 20px;">visibility</span>
                  </button>
                </div>

                <!-- 3-Segment Password Strength Meter matching Image 2 -->
                <div style="display: flex; gap: 4px; height: 3px; margin-top: 8px;">
                  <div id="signUpBar1" style="flex: 1; height: 100%; background-color: #e4e3db; border-radius: 999px; transition: background-color 0.2s;"></div>
                  <div id="signUpBar2" style="flex: 1; height: 100%; background-color: #e4e3db; border-radius: 999px; transition: background-color 0.2s;"></div>
                  <div id="signUpBar3" style="flex: 1; height: 100%; background-color: #e4e3db; border-radius: 999px; transition: background-color 0.2s;"></div>
                </div>
                <div style="display: flex; justify-content: space-between; font-size: 11px; font-family: 'JetBrains Mono', monospace; color: #5e5e5c; margin-top: 6px;">
                  <span>Password requirements: 8+ chars, 1 number</span>
                  <span id="signUpStatusText">Awaiting input</span>
                </div>
              </div>

              <button type="submit" style="width: 100%; height: 44px; background-color: #1b1c17; color: #ffffff; font-size: 13px; font-weight: 500; border-radius: 4px; display: flex; align-items: center; justify-content: center; gap: 8px; cursor: pointer; margin-top: 6px; border: none; transition: background-color 0.15s ease;">
                <span>Create account & enter HackMate</span>
                <span class="material-symbols-outlined" style="font-size: 16px;">arrow_forward</span>
              </button>
            </form>
          </div>'''

if old_signup_form in html:
    html = html.replace(old_signup_form, new_signup_form)
    print("Updated Sign Up form in home.html")
else:
    print("WARNING: old_signup_form not found")

# Update Reset Password email input placeholder in home.html
html = html.replace('placeholder="name@university.edu"', 'placeholder="xxxxxx@psgitech.ac.in"')

# Add student-riya to quick personas demo in home.html:
old_quick_personas = '''              <div style="display: flex; flex-direction: column; gap: 6px;">
                <button type="button" onclick="handleQuickPersonaLogin('student-alex')" class="persona-card-item">'''

new_quick_personas = '''              <div style="display: flex; flex-direction: column; gap: 6px;">
                <button type="button" onclick="handleQuickPersonaLogin('student-riya')" class="persona-card-item">
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" style="width: 28px; height: 28px; border-radius: 50%; object-fit: cover;" />
                    <div>
                      <div style="font-size: 12px; font-weight: 600; color: #1b1c17;">Riya</div>
                      <div style="font-size: 10px; color: #5e5e5c;">Lead AI Engineer • PSG iTech (xxxxxx@psgitech.ac.in)</div>
                    </div>
                  </div>
                  <span style="font-size: 11px; color: #ad2b19; font-weight: 600;">Sign in →</span>
                </button>
                <button type="button" onclick="handleQuickPersonaLogin('student-alex')" class="persona-card-item">'''

if old_quick_personas in html:
    html = html.replace(old_quick_personas, new_quick_personas)
    print("Added student-riya to quick personas in home.html")

# Add student-riya to STUDENTS array in home.html:
students_array_start = '    const STUDENTS = ['
student_riya_entry = '''    const STUDENTS = [
      {
        uid: 'student-riya',
        fullName: 'Riya',
        email: 'xxxxxx@psgitech.ac.in',
        collegeName: 'PSG iTech',
        department: 'Computer Science and Engineering',
        academicYear: '3rd Year',
        bio: 'AI & Systems engineer at PSG Institute of Technology and Applied Research. Passionate about machine learning pipelines and hackathon innovation.',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
        skills: [{ name: 'Python', level: 'Expert' }, { name: 'Machine Learning', level: 'Expert' }, { name: 'React', level: 'Advanced' }],
        interests: ['AI & Machine Learning', 'Systems Architecture', 'Hackathons'],
        preferredRoles: ['Lead AI Engineer', 'Full-Stack Developer'],
        availability: { hoursPerWeek: 20, status: 'Looking for Team' },
        projects: [{ title: 'Prism AI Engine', description: 'Real-time collaborative intelligence engine.', role: 'Lead Architect' }],
        hackathons: 4,
        wins: 2
      },'''

if students_array_start in html and "'student-riya'" not in html:
    html = html.replace(students_array_start, student_riya_entry)
    print("Added student-riya to STUDENTS in home.html")

# Add toggleSignUpPasswordVisibility and updateSignUpPasswordStrength to JS in home.html:
js_target = '    function togglePasswordVisibility() {'
js_addition = '''    function toggleSignUpPasswordVisibility() {
      const pwdInput = document.getElementById('signUpPassword');
      const icon = document.getElementById('signUpPasswordEyeIcon');
      if (pwdInput.type === 'password') {
        pwdInput.type = 'text';
        icon.innerText = 'visibility_off';
      } else {
        pwdInput.type = 'password';
        icon.innerText = 'visibility';
      }
    }

    function updateSignUpPasswordStrength(val) {
      const b1 = document.getElementById('signUpBar1');
      const b2 = document.getElementById('signUpBar2');
      const b3 = document.getElementById('signUpBar3');
      const st = document.getElementById('signUpStatusText');
      if (!val) {
        b1.style.backgroundColor = '#e4e3db';
        b2.style.backgroundColor = '#e4e3db';
        b3.style.backgroundColor = '#e4e3db';
        st.innerText = 'Awaiting input';
        st.style.color = '#5e5e5c';
        return;
      }
      let score = 0;
      if (val.length >= 8) score++;
      if (/[0-9]/.test(val) || /[^A-Za-z0-9]/.test(val)) score++;
      if (val.length >= 12 && /[A-Z]/.test(val)) score++;

      if (score === 1) {
        b1.style.backgroundColor = '#8d706b';
        b2.style.backgroundColor = '#e4e3db';
        b3.style.backgroundColor = '#e4e3db';
        st.innerText = 'Basic';
        st.style.color = '#8d706b';
      } else if (score === 2) {
        b1.style.backgroundColor = '#ad2b19';
        b2.style.backgroundColor = '#ad2b19';
        b3.style.backgroundColor = '#e4e3db';
        st.innerText = 'Robust';
        st.style.color = '#ad2b19';
      } else {
        b1.style.backgroundColor = '#10B981';
        b2.style.backgroundColor = '#10B981';
        b3.style.backgroundColor = '#10B981';
        st.innerText = 'Fortified';
        st.style.color = '#10B981';
      }
    }

    function togglePasswordVisibility() {'''

if js_target in html:
    html = html.replace(js_target, js_addition)
    print("Added helper functions to JS in home.html")

# Update handleAuthLoginSubmit in home.html:
old_login_handler = '''    function handleAuthLoginSubmit(e) {
      e.preventDefault();
      const email = document.getElementById('authEmailInput').value;
      const matched = STUDENTS.find(s => s.email.toLowerCase() === email.toLowerCase()) || STUDENTS[0];
      playWelcomeAnimation(matched.fullName, matched.uid);
    }'''

new_login_handler = '''    function handleAuthLoginSubmit(e) {
      e.preventDefault();
      const email = (document.getElementById('authEmailInput').value || '').trim();
      let matched = STUDENTS.find(s => s.email.toLowerCase() === email.toLowerCase());
      if (!matched) {
        if (email.includes('psgitech.ac.in') || !email) {
          matched = STUDENTS.find(s => s.uid === 'student-riya') || STUDENTS[0];
        } else {
          matched = STUDENTS[0];
        }
      }
      playWelcomeAnimation(matched.fullName, matched.uid);
    }'''

if old_login_handler in html:
    html = html.replace(old_login_handler, new_login_handler)
    print("Updated handleAuthLoginSubmit in home.html")

with open('home.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("Saved home.html successfully!")
