import os

with open('home.html.bak', 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Update Head: add fonts and CSS
font_tag_target = '<link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">'

font_replacement = '''  <!-- Google Fonts: Geist, Newsreader, Plus Jakarta Sans, JetBrains Mono & Material Symbols -->
  <link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet">'''

if font_tag_target in html:
    html = html.replace(font_tag_target, font_replacement)
    print("Fonts updated")
else:
    print("WARNING: font_tag_target not found")

# Additional CSS for Stitch & 4K Welcome
extra_css = '''
    /* ========================================================= */
    /* GOOGLE STITCH AUTHENTICATION & 4K WELCOME SEQUENCE STYLES */
    /* ========================================================= */
    .stitch-auth-section {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background-color: #fbf9f1;
      font-family: 'Geist', var(--font-sans);
      color: #1b1c17;
      position: relative;
      z-index: 10;
    }
    .stitch-auth-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 40px;
      height: 72px;
      border-bottom: 1px solid #e4e3db;
      background-color: #fbf9f1;
    }
    .stitch-main-layout {
      display: flex;
      flex: 1;
      width: 100%;
      min-height: calc(100vh - 72px);
    }
    .stitch-left-panel {
      width: 50%;
      padding: 40px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      background-color: #fbf9f1;
      border-right: 1px solid #e4e3db;
    }
    .stitch-right-panel {
      width: 50%;
      padding: 40px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      background-color: rgba(245, 244, 236, 0.5);
    }
    @media (max-width: 960px) {
      .stitch-main-layout {
        flex-direction: column;
      }
      .stitch-left-panel, .stitch-right-panel {
        width: 100%;
        border-right: none;
        padding: 24px;
      }
      .stitch-right-panel {
        border-top: 1px solid #e4e3db;
      }
    }
    .stitch-tab-btn {
      flex: 1;
      padding: 8px 0;
      text-align: center;
      font-size: 12px;
      font-weight: 500;
      border-radius: 6px;
      border: none;
      background: transparent;
      color: #5e5e5c;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .stitch-tab-btn.active {
      background-color: #ffffff;
      color: #1b1c17;
      font-weight: 600;
      box-shadow: 0 1px 3px rgba(0,0,0,0.06);
    }
    .stitch-input {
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
    }
    .persona-card-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 9px 12px;
      background-color: #f5f4ec;
      border: 1px solid #e4e3db;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.15s ease;
      text-align: left;
    }
    .persona-card-item:hover {
      background-color: #ffffff;
      border-color: #ad2b19;
      transform: translateY(-1px);
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }

    /* 4K FULLSCREEN VIDEO TAKEOVER OVERLAY */
    #welcomeVideoOverlay {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      z-index: 99999;
      background-color: #070707;
      display: none;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      opacity: 0;
      transition: opacity 0.4s ease;
    }
    #welcomeVideoOverlay.active {
      display: flex;
      opacity: 1;
    }
    #stitchWelcomeVideo {
      position: absolute;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      object-fit: cover;
      object-position: center center;
      filter: contrast(1.08) brightness(1.02);
    }
    .video-radial-vignette {
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at center, rgba(7, 7, 7, 0) 45%, rgba(7, 7, 7, 0.6) 80%, #070707 100%);
      pointer-events: none;
      z-index: 2;
    }
    .video-progress-top {
      position: absolute;
      top: 0;
      left: 0;
      height: 3px;
      width: 0%;
      background-color: #E8593A;
      box-shadow: 0 0 12px #E8593A;
      z-index: 30;
      transition: width 0.1s linear;
    }
    .video-hud-top {
      position: absolute;
      top: 28px;
      left: 32px;
      right: 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      z-index: 20;
    }
    .narrative-scene {
      display: none;
      flex-direction: column;
      align-items: center;
      animation: sceneFadeIn 0.35s ease forwards;
    }
    .narrative-scene.active {
      display: flex;
    }
    @keyframes sceneFadeIn {
      from { opacity: 0; transform: translateY(10px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
'''

html = html.replace('  </style>', extra_css + '  </style>')

# 2. Section insertion:
# Right before <!-- Global Header matching Figma -->
# We insert #stitchAuthSection and #welcomeVideoOverlay, and open #platformSection
auth_and_video_html = '''  <!-- ================================================================= -->
  <!-- 1. GOOGLE STITCH AUTHENTICATION SECTION (Source of Truth)          -->
  <!-- ================================================================= -->
  <section id="stitchAuthSection" class="stitch-auth-section">
    <!-- Stitch Navigation Bar -->
    <header class="stitch-auth-header">
      <div style="display: flex; align-items: center; gap: 16px;">
        <div style="display: flex; align-items: center; gap: 10px;">
          <div style="width: 34px; height: 34px; border-radius: 8px; background-color: #1b1c17; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
            <span style="color: #ffffff; font-weight: 800; font-size: 16px; font-family: 'JetBrains Mono', monospace;">H</span>
          </div>
          <span style="font-size: 20px; font-weight: 700; letter-spacing: -0.02em; color: #1b1c17;">
            hackmate<span style="color: #ad2b19;">.</span>
          </span>
        </div>
        <div style="display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; background-color: #f0eee6; border-radius: 999px; border: 1px solid #e4e3db;">
          <div style="width: 6px; height: 6px; border-radius: 50%; background-color: #ad2b19;"></div>
          <span style="font-size: 11px; font-family: 'JetBrains Mono', monospace; font-weight: 500; color: #5e5e5c; text-transform: uppercase; letter-spacing: 0.04em;">
            Team Engine • Season Active
          </span>
        </div>
      </div>

      <div style="display: flex; align-items: center; gap: 10px;">
        <button type="button" onclick="bypassToPlatform('student-alex')" style="font-size: 12px; font-weight: 500; color: #5e5e5c; padding: 7px 14px; border-radius: 999px; border: 1px solid #e4e3db; background: #ffffff; cursor: pointer;">
          Explore as Guest →
        </button>
      </div>
    </header>

    <!-- Stitch Main 2-Column Grid -->
    <main class="stitch-main-layout">
      <!-- LEFT PANEL: Multi-View Form & Quick Personas -->
      <section class="stitch-left-panel">
        <div style="width: 100%; max-width: 420px; margin: 0 auto;">
          <!-- 3-Tab Switcher -->
          <div style="display: flex; align-items: center; padding: 4px; background-color: #f5f4ec; border-radius: 8px; border: 1px solid #e4e3db; margin-bottom: 24px;">
            <button type="button" id="tabBtnSignIn" onclick="switchAuthTab('signin')" class="stitch-tab-btn active">Sign In</button>
            <button type="button" id="tabBtnSignUp" onclick="switchAuthTab('signup')" class="stitch-tab-btn">Create Account</button>
            <button type="button" id="tabBtnReset" onclick="switchAuthTab('reset')" class="stitch-tab-btn">Reset Password</button>
          </div>

          <!-- TAB 1: SIGN IN -->
          <div id="authViewSignIn" style="display: flex; flex-direction: column; gap: 14px;">
            <div>
              <h2 style="font-size: 22px; font-weight: 600; color: #1b1c17; letter-spacing: -0.01em; line-height: 30px;">
                Welcome back to HackMate
              </h2>
              <p style="font-size: 13px; color: #5e5e5c; margin-top: 3px;">
                Assemble your dream hackathon squad with 5-factor matching.
              </p>
            </div>

            <!-- Google OAuth Button -->
            <button type="button" onclick="handleQuickPersonaLogin('student-priya')" style="width: 100%; height: 42px; padding: 0 16px; background-color: #ffffff; border: 1px solid #e4e3db; color: #1b1c17; border-radius: 4px; font-size: 13px; font-weight: 500; display: flex; align-items: center; justify-content: center; gap: 10px; cursor: pointer; transition: all 0.15s ease;">
              <svg style="width: 16px; height: 16px;" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
              </svg>
              <span>Sign in with Google</span>
            </button>

            <!-- Divider -->
            <div style="position: relative; display: flex; align-items: center; justify-content: center; margin: 4px 0;">
              <div style="width: 100%; border-top: 1px solid #e4e3db;"></div>
              <span style="position: absolute; background-color: #fbf9f1; padding: 0 12px; font-size: 11px; font-family: 'JetBrains Mono', monospace; color: #5e5e5c; text-transform: uppercase; letter-spacing: 0.05em;">
                or sign in with email
              </span>
            </div>

            <!-- Email Form -->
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
            </form>

            <!-- 1-Click Persona Demo Cards -->
            <div style="margin-top: 14px; padding-top: 14px; border-top: 1px solid #e4e3db;">
              <span style="display: block; font-size: 11px; font-family: 'JetBrains Mono', monospace; color: #5e5e5c; text-transform: uppercase; margin-bottom: 8px; letter-spacing: 0.04em;">
                Quick Demo — Sign in as Persona:
              </span>
              <div style="display: flex; flex-direction: column; gap: 6px;">
                <button type="button" onclick="handleQuickPersonaLogin('student-alex')" class="persona-card-item">
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" style="width: 28px; height: 28px; border-radius: 50%; object-fit: cover;" />
                    <div>
                      <div style="font-size: 12px; font-weight: 600; color: #1b1c17;">Alex Rivera</div>
                      <div style="font-size: 10px; color: #5e5e5c;">Frontend Architect • Stanford</div>
                    </div>
                  </div>
                  <span style="font-size: 11px; color: #ad2b19; font-weight: 600;">Sign in →</span>
                </button>
                <button type="button" onclick="handleQuickPersonaLogin('student-priya')" class="persona-card-item">
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100" style="width: 28px; height: 28px; border-radius: 50%; object-fit: cover;" />
                    <div>
                      <div style="font-size: 12px; font-weight: 600; color: #1b1c17;">Priya Sharma</div>
                      <div style="font-size: 10px; color: #5e5e5c;">Lead AI Engineer • UC Berkeley</div>
                    </div>
                  </div>
                  <span style="font-size: 11px; color: #ad2b19; font-weight: 600;">Sign in →</span>
                </button>
                <button type="button" onclick="handleQuickPersonaLogin('student-sarah')" class="persona-card-item">
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=100" style="width: 28px; height: 28px; border-radius: 50%; object-fit: cover;" />
                    <div>
                      <div style="font-size: 12px; font-weight: 600; color: #1b1c17;">Sarah Chen</div>
                      <div style="font-size: 10px; color: #5e5e5c;">Principal Designer • CMU</div>
                    </div>
                  </div>
                  <span style="font-size: 11px; color: #ad2b19; font-weight: 600;">Sign in →</span>
                </button>
                <button type="button" onclick="handleQuickPersonaLogin('student-david')" class="persona-card-item">
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" style="width: 28px; height: 28px; border-radius: 50%; object-fit: cover;" />
                    <div>
                      <div style="font-size: 12px; font-weight: 600; color: #1b1c17;">David Kim</div>
                      <div style="font-size: 10px; color: #5e5e5c;">Firmware Lead • MIT</div>
                    </div>
                  </div>
                  <span style="font-size: 11px; color: #ad2b19; font-weight: 600;">Sign in →</span>
                </button>
              </div>
            </div>
          </div>

          <!-- TAB 2: CREATE ACCOUNT -->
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
          </div>

          <!-- TAB 3: RESET PASSWORD -->
          <div id="authViewReset" style="display: none; flex-direction: column; gap: 14px;">
            <div>
              <h2 style="font-size: 22px; font-weight: 600; color: #1b1c17; letter-spacing: -0.01em; line-height: 30px;">
                Reset your password
              </h2>
              <p style="font-size: 13px; color: #5e5e5c; margin-top: 3px;">
                Enter your registered university email to receive a secure recovery code.
              </p>
            </div>
            <form onsubmit="handleAuthResetSubmit(event)" style="display: flex; flex-direction: column; gap: 12px;">
              <div>
                <label style="display: block; font-size: 11px; font-weight: 500; color: #1b1c17; margin-bottom: 4px;">Email</label>
                <input type="email" required value="alex.rivera@stanford.edu" class="stitch-input" placeholder="name@university.edu" />
              </div>
              <button type="submit" style="width: 100%; height: 42px; background-color: #1b1c17; color: #ffffff; font-size: 13px; font-weight: 500; border-radius: 4px; display: flex; align-items: center; justify-content: center; gap: 6px; cursor: pointer; border: none;">
                <span>Send recovery email</span>
                <span class="material-symbols-outlined" style="font-size: 16px;">send</span>
              </button>
              <div style="text-align: center; padding-top: 4px;">
                <button type="button" onclick="switchAuthTab('signin')" style="color: #5e5e5c; font-size: 12px; font-weight: 500; border: none; background: none; cursor: pointer;">
                  ← Return to sign in
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <!-- RIGHT PANEL: Visual Container matching Stitch -->
      <section class="stitch-right-panel">
        <div style="width: 100%; height: 100%; min-height: 520px; max-height: 680px; overflow: hidden; border: 1px solid #e4e3db; background-color: #ffffff; box-shadow: 0 1px 3px rgba(0,0,0,0.05); display: flex; align-items: center; justify-content: center; border-radius: 16px; position: relative;">
          <img id="stitchPosterImg" alt="Gravitational lensing black hole data stream" src="welcome-thumb.jpg" onerror="this.src='public/welcome-thumb.jpg'" style="width: 100%; height: 100%; object-fit: cover; filter: contrast(1.05); border-radius: 16px; display: block;" />
        </div>
      </section>
    </main>
  </section>

  <!-- ================================================================= -->
  <!-- 2. 4K FULLSCREEN VIDEO TAKEOVER OVERLAY (Fills 1280x1024 Edge-to-Edge) -->
  <!-- ================================================================= -->
  <div id="welcomeVideoOverlay">
    <!-- The Exact 4K Ultra HD Video -->
    <video id="stitchWelcomeVideo" src="welcome-video.mp4" poster="welcome-thumb.jpg" playsinline muted autoplay></video>

    <!-- Radial Dark Vignette -->
    <div class="video-radial-vignette"></div>

    <!-- Top Terracotta Progress Bar -->
    <div id="welcomeProgressBar" class="video-progress-top"></div>

    <!-- Top HUD Controls: Telemetry + 4K Badge + Audio Toggle + Skip Button -->
    <div class="video-hud-top">
      <!-- Live Telemetry Pill -->
      <div class="video-glass-pill">
        <div style="width: 8px; height: 8px; border-radius: 50%; background-color: #E8593A; box-shadow: 0 0 8px #E8593A;"></div>
        <span id="telemetryStatusText">AUTHENTICATED // STREAM INITIALIZED</span>
      </div>

      <!-- Action Controls -->
      <div style="display: flex; align-items: center; gap: 10px;">
        <!-- 4K UHD Quality Badge -->
        <div class="video-glass-pill" style="padding: 5px 12px; gap: 6px;">
          <span style="background-color: #E8593A; color: #ffffff; padding: 1px 5px; border-radius: 3px; font-weight: 700; font-size: 10px; letter-spacing: 0.05em;">4K</span>
          <span style="color: rgba(255, 255, 255, 0.88);">2160P UHD</span>
        </div>

        <!-- Mute / Unmute Toggle -->
        <button type="button" id="videoMuteBtn" onclick="toggleVideoMute()" class="video-control-btn" style="width: 36px; height: 36px; display: flex; align-items: center; justify-content: center;" title="Toggle Audio">
          <span id="videoMuteIcon" class="material-symbols-outlined" style="font-size: 18px;">volume_off</span>
        </button>

        <!-- Accessible Skip Button -->
        <button type="button" onclick="handleSkipWelcome()" class="video-control-btn" style="padding: 8px 18px; font-size: 12px; font-weight: 600; display: flex; align-items: center; gap: 6px;" title="Skip to Dashboard [ESC]">
          <span>Skip to Dashboard</span>
          <span style="font-family: 'JetBrains Mono', monospace; font-size: 10px; background-color: rgba(255, 255, 255, 0.16); padding: 2px 5px; border-radius: 4px;">ESC</span>
        </button>
      </div>
    </div>

    <!-- Central Synchronized Narrative Overlay -->
    <div class="video-narrative-container">
      <!-- Scene 1: Initial Stream -->
      <div id="narrativeScene1" class="narrative-scene active">
        <div style="width: 44px; height: 44px; border-radius: 12px; background-color: rgba(18, 18, 18, 0.85); backdrop-filter: blur(12px); border: 1px solid rgba(255, 255, 255, 0.2); display: flex; align-items: center; justify-content: center; margin-bottom: 12px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);">
          <span style="color: #ffffff; font-weight: 800; font-size: 18px; font-family: 'JetBrains Mono', monospace;">H</span>
        </div>
        <p style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: rgba(255, 255, 255, 0.85); letter-spacing: 0.04em;">
          SESSION AUTHENTICATED // INITIALIZING COLLABORATIVE STREAM
        </p>
      </div>

      <!-- Scene 2: The Idea -->
      <div id="narrativeScene2" class="narrative-scene">
        <div style="width: 10px; height: 10px; border-radius: 50%; background-color: #E8593A; box-shadow: 0 0 16px #E8593A, 0 0 32px #E8593A; margin-bottom: 16px;"></div>
        <h2 style="font-family: 'Newsreader', serif; font-style: italic; font-size: 42px; font-weight: 400; color: #FAF7F2; line-height: 1.2; text-shadow: 0 4px 24px rgba(0, 0, 0, 0.9);">
          Alone, you imagine.
        </h2>
        <p style="font-family: 'JetBrains Mono', monospace; font-size: 11px; color: rgba(255, 255, 255, 0.65); letter-spacing: 0.08em; text-transform: uppercase; margin-top: 8px;">
          The spark of a solitary vision
        </p>
      </div>

      <!-- Scene 3: Connection & Influx -->
      <div id="narrativeScene3" class="narrative-scene">
        <h2 style="font-family: 'Newsreader', serif; font-size: 44px; font-weight: 500; color: #FAF7F2; line-height: 1.2; text-shadow: 0 4px 28px rgba(0, 0, 0, 0.9);">
          Together, you innovate.
        </h2>
        <div style="display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; margin-top: 14px;">
          <span style="background-color: rgba(255, 255, 255, 0.12); backdrop-filter: blur(8px); border: 1px solid rgba(255, 255, 255, 0.2); color: #ffffff; padding: 4px 12px; border-radius: 999px; font-size: 11px; font-family: 'JetBrains Mono', monospace;">AI • SYSTEMS</span>
          <span style="background-color: rgba(255, 255, 255, 0.12); backdrop-filter: blur(8px); border: 1px solid rgba(255, 255, 255, 0.2); color: #ffffff; padding: 4px 12px; border-radius: 999px; font-size: 11px; font-family: 'JetBrains Mono', monospace;">DESIGN TOKENS</span>
          <span style="background-color: rgba(255, 255, 255, 0.12); backdrop-filter: blur(8px); border: 1px solid rgba(255, 255, 255, 0.2); color: #ffffff; padding: 4px 12px; border-radius: 999px; font-size: 11px; font-family: 'JetBrains Mono', monospace;">EDGE FIRMWARE</span>
          <span style="background-color: rgba(255, 255, 255, 0.12); backdrop-filter: blur(8px); border: 1px solid rgba(255, 255, 255, 0.2); color: #ffffff; padding: 4px 12px; border-radius: 999px; font-size: 11px; font-family: 'JetBrains Mono', monospace;">FRONTEND ENGINE</span>
        </div>
      </div>

      <!-- Scene 4: Celestial Iris Bloom & Brand Reveal -->
      <div id="narrativeScene4" class="narrative-scene">
        <div style="width: 52px; height: 52px; border-radius: 14px; background-color: rgba(18, 18, 18, 0.85); backdrop-filter: blur(14px); border: 1px solid rgba(255, 255, 255, 0.25); display: flex; align-items: center; justify-content: center; margin-bottom: 14px; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);">
          <span style="color: #ffffff; font-weight: 800; font-size: 22px; font-family: 'JetBrains Mono', monospace;">H</span>
        </div>
        <h1 style="font-family: 'Newsreader', serif; font-size: 46px; font-weight: 500; color: #FAF7F2; line-height: 1.2; text-shadow: 0 4px 28px rgba(0, 0, 0, 0.9); margin-bottom: 8px;">
          Alone, You Imagine. <span style="font-style: italic; color: #E8593A;">Together, You Innovate.</span>
        </h1>
        <p id="welcomeUserGreeting" style="font-size: 14px; color: rgba(255, 255, 255, 0.88); text-shadow: 0 2px 14px rgba(0, 0, 0, 0.9);">
          Welcome back. Your workspace is ready.
        </p>
      </div>

      <!-- Scene 5: Entering Platform -->
      <div id="narrativeScene5" class="narrative-scene">
        <div style="display: inline-flex; align-items: center; gap: 8px; background-color: rgba(16, 185, 129, 0.2); border: 1px solid rgba(16, 185, 129, 0.4); padding: 6px 16px; border-radius: 999px; margin-bottom: 12px;">
          <div style="width: 8px; height: 8px; border-radius: 50%; background-color: #10B981; box-shadow: 0 0 8px #10B981;"></div>
          <span style="font-size: 11px; font-family: 'JetBrains Mono', monospace; font-weight: 600; color: #6EE7B7;">
            WORKSPACE INITIALIZED
          </span>
        </div>
        <h3 style="font-size: 24px; font-weight: 600; color: #ffffff; text-shadow: 0 2px 14px rgba(0, 0, 0, 0.9);">
          Entering HackMate Platform...
        </h3>
      </div>
    </div>
  </div>

  <!-- ================================================================= -->
  <!-- 3. MAIN AUTHENTICATED PLATFORM SECTION                             -->
  <!-- ================================================================= -->
  <div id="platformSection" style="display: none; flex-direction: column; min-height: 100vh;">
'''

header_marker = '  <!-- Global Header matching Figma -->'
if header_marker in html:
    html = html.replace(header_marker, auth_and_video_html + header_marker)
    print("Inserted auth and video sections")
else:
    print("ERROR: header_marker not found")

# Close platformSection after </footer>
footer_marker = '  </footer>'
if footer_marker in html:
    html = html.replace(footer_marker, footer_marker + '\n  </div><!-- End platformSection -->')
    print("Closed platformSection")
else:
    print("ERROR: footer_marker not found")

# Add "Sign Out" and "Replay 4K" buttons to Header right actions
header_actions_target = '''        <!-- User Avatar -->
        <button onclick="navigateTo('profile')" style="display: flex; align-items: center; padding: 2px; border-radius: var(--radius-pill); border: 1px solid var(--border-light); background: #FFF;">
          <img id="headerUserAvatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="Avatar" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover;" />
        </button>'''

header_actions_replacement = '''        <!-- Replay 4K Welcome Sequence -->
        <button onclick="playWelcomeAnimation(getCurrentStudent().fullName)" class="pill-button-outline" style="font-size: 12px; padding: 6px 14px; gap: 6px; display: inline-flex; align-items: center;" title="Replay 4K Welcome Sequence">
          <span class="material-symbols-outlined" style="font-size: 16px; color: var(--accent-terracotta);">play_circle</span>
          <span>Replay 4K</span>
        </button>

        <!-- Sign Out / Switch Persona -->
        <button onclick="handleSignOut()" class="pill-button-outline" style="font-size: 12px; padding: 6px 14px; gap: 6px; display: inline-flex; align-items: center;" title="Sign out to Google Stitch Login">
          <span class="material-symbols-outlined" style="font-size: 16px; color: #5e5e5c;">logout</span>
          <span>Sign Out</span>
        </button>

        <!-- User Avatar -->
        <button onclick="navigateTo('profile')" style="display: flex; align-items: center; padding: 2px; border-radius: var(--radius-pill); border: 1px solid var(--border-light); background: #FFF;">
          <img id="headerUserAvatar" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="Avatar" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover;" />
        </button>'''

if header_actions_target in html:
    html = html.replace(header_actions_target, header_actions_replacement)
    print("Header actions updated with Sign Out and Replay 4K")
else:
    print("WARNING: header_actions_target not found")

# 3. Add JS Auth & Video Controller at the bottom of <script>
script_addition = '''
    /* ================================================================= */
    /* AUTH & 4K WELCOME SEQUENCE CONTROLLER                             */
    /* ================================================================= */
    let currentAuthTab = 'signin';
    let isVideoMuted = true;
    let welcomeSequenceActive = false;
    let pendingStudentUid = 'student-alex';

    function switchAuthTab(tab) {
      currentAuthTab = tab;
      document.getElementById('tabBtnSignIn').classList.toggle('active', tab === 'signin');
      document.getElementById('tabBtnSignUp').classList.toggle('active', tab === 'signup');
      document.getElementById('tabBtnReset').classList.toggle('active', tab === 'reset');

      document.getElementById('authViewSignIn').style.display = tab === 'signin' ? 'flex' : 'none';
      document.getElementById('authViewSignUp').style.display = tab === 'signup' ? 'flex' : 'none';
      document.getElementById('authViewReset').style.display = tab === 'reset' ? 'flex' : 'none';
    }

    function togglePasswordVisibility() {
      const pwdInput = document.getElementById('authPasswordInput');
      const icon = document.getElementById('passwordEyeIcon');
      if (pwdInput.type === 'password') {
        pwdInput.type = 'text';
        icon.innerText = 'visibility_off';
      } else {
        pwdInput.type = 'password';
        icon.innerText = 'visibility';
      }
    }

    function handleAuthLoginSubmit(e) {
      e.preventDefault();
      const email = document.getElementById('authEmailInput').value;
      const matched = STUDENTS.find(s => s.email.toLowerCase() === email.toLowerCase()) || STUDENTS[0];
      playWelcomeAnimation(matched.fullName, matched.uid);
    }

    function handleQuickPersonaLogin(uid) {
      const student = STUDENTS.find(s => s.uid === uid) || STUDENTS[0];
      playWelcomeAnimation(student.fullName, student.uid);
    }

    function handleAuthSignUpSubmit(e) {
      e.preventDefault();
      const name = document.getElementById('signUpName').value;
      const college = document.getElementById('signUpCollege').value;
      const email = document.getElementById('signUpEmail').value;

      // Create new student
      const newStudent = {
        uid: 'student-' + Date.now(),
        fullName: name,
        email: email,
        collegeName: college,
        department: 'Computer Science',
        academicYear: '1st Year',
        bio: 'Builder & innovator on HackMate.',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
        skills: [{ name: 'React', level: 'Intermediate' }, { name: 'Python', level: 'Intermediate' }],
        interests: ['AI & Machine Learning', 'Web Development'],
        preferredRoles: ['Full-Stack Developer'],
        availability: { hoursPerWeek: 15, status: 'Looking for Team' },
        projects: [],
        hackathons: 1,
        wins: 0
      };
      STUDENTS.unshift(newStudent);
      playWelcomeAnimation(newStudent.fullName, newStudent.uid);
    }

    function handleAuthResetSubmit(e) {
      e.preventDefault();
      alert('Password reset instructions have been dispatched to your institutional email.');
      switchAuthTab('signin');
    }

    function bypassToPlatform(uid) {
      const student = STUDENTS.find(s => s.uid === uid) || STUDENTS[0];
      showPlatformView(student);
    }

    function playWelcomeAnimation(userName, targetUid) {
      welcomeSequenceActive = true;
      if (targetUid) pendingStudentUid = targetUid;

      const overlay = document.getElementById('welcomeVideoOverlay');
      const video = document.getElementById('stitchWelcomeVideo');
      const userGreeting = document.getElementById('welcomeUserGreeting');
      if (userGreeting) {
        userGreeting.innerHTML = `Welcome back, <strong style="color: #ffffff;">${userName}</strong>. Your workspace is ready.`;
      }

      overlay.style.display = 'flex';
      // Trigger reflow for transition
      void overlay.offsetWidth;
      overlay.classList.add('active');

      video.currentTime = 0;
      video.muted = isVideoMuted;
      video.play().catch(err => {
        console.warn('Autoplay prevented, retrying muted:', err);
        video.muted = true;
        video.play();
      });
    }

    function toggleVideoMute() {
      const video = document.getElementById('stitchWelcomeVideo');
      const icon = document.getElementById('videoMuteIcon');
      isVideoMuted = !isVideoMuted;
      video.muted = isVideoMuted;
      icon.innerText = isVideoMuted ? 'volume_off' : 'volume_up';
    }

    function handleSkipWelcome() {
      if (!welcomeSequenceActive) return;
      welcomeSequenceActive = false;

      const overlay = document.getElementById('welcomeVideoOverlay');
      const video = document.getElementById('stitchWelcomeVideo');
      video.pause();

      overlay.classList.remove('active');
      setTimeout(() => {
        overlay.style.display = 'none';
        const student = STUDENTS.find(s => s.uid === pendingStudentUid) || STUDENTS[0];
        showPlatformView(student);
      }, 350);
    }

    function showPlatformView(student) {
      currentStudentId = student.uid;
      sessionStorage.setItem('hackmate_logged_in_user', student.uid);

      document.getElementById('stitchAuthSection').style.display = 'none';
      document.getElementById('platformSection').style.display = 'flex';

      // Update avatars
      document.getElementById('headerUserAvatar').src = student.avatarUrl;
      document.getElementById('dockUserAvatar').src = student.avatarUrl;

      // Render default feed
      renderFeedView();
      window.scrollTo(0, 0);
    }

    function handleSignOut() {
      sessionStorage.removeItem('hackmate_logged_in_user');
      document.getElementById('platformSection').style.display = 'none';
      document.getElementById('stitchAuthSection').style.display = 'flex';
      window.scrollTo(0, 0);
    }

    // Video synchronization listener
    const welcomeVideoElem = document.getElementById('stitchWelcomeVideo');
    welcomeVideoElem.addEventListener('timeupdate', () => {
      const t = welcomeVideoElem.currentTime;
      const dur = welcomeVideoElem.duration || 6.0;
      const progress = (t / dur) * 100;

      // Update progress bar
      const progressBar = document.getElementById('welcomeProgressBar');
      if (progressBar) progressBar.style.width = `${progress}%`;

      // Update scene classes
      // 0.0 - 1.2s: Scene 1
      // 1.2 - 2.8s: Scene 2
      // 2.8 - 4.2s: Scene 3
      // 4.2 - 5.5s: Scene 4
      // 5.5 - 6.0s: Scene 5
      let activeScene = 1;
      let statusText = 'AUTHENTICATED // STREAM INITIALIZED';

      if (t < 1.2) {
        activeScene = 1;
        statusText = 'AUTHENTICATED // STREAM INITIALIZED';
      } else if (t < 2.8) {
        activeScene = 2;
        statusText = 'PHASE 01 // THE SEED';
      } else if (t < 4.2) {
        activeScene = 3;
        statusText = 'PHASE 02 // WARP INFLUX';
      } else if (t < 5.5) {
        activeScene = 4;
        statusText = 'PHASE 03 // CELESTIAL IRIS';
      } else {
        activeScene = 5;
        statusText = 'ENTERING DASHBOARD';
      }

      for (let s = 1; s <= 5; s++) {
        const sceneEl = document.getElementById(`narrativeScene${s}`);
        if (sceneEl) sceneEl.classList.toggle('active', s === activeScene);
      }

      const statusEl = document.getElementById('telemetryStatusText');
      if (statusEl) statusEl.innerText = statusText;
    });

    welcomeVideoElem.addEventListener('ended', () => {
      handleSkipWelcome();
    });

    // Keyboard ESC to skip
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        handleSkipWelcome();
      }
    });

    // Auto-detect previous session on initial load
    window.addEventListener('DOMContentLoaded', () => {
      const savedUser = sessionStorage.getItem('hackmate_logged_in_user');
      if (savedUser) {
        const student = STUDENTS.find(s => s.uid === savedUser) || STUDENTS[0];
        showPlatformView(student);
      } else {
        // Default to Google Stitch Login View
        document.getElementById('stitchAuthSection').style.display = 'flex';
        document.getElementById('platformSection').style.display = 'none';
      }
    });
'''

# Replace the initial renderFeedView call
initial_call_target = '''    // INITIAL LOAD
    renderFeedView();
  </script>'''

if initial_call_target in html:
    html = html.replace(initial_call_target, script_addition + '\n  </script>')
    print("Script addition applied")
else:
    print("WARNING: initial_call_target not found")

with open('home.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("home.html patched successfully! New length:", len(html))
