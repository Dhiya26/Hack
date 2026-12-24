const fs = require('fs');
const path = require('path');

// 1. Update src/services/mockStore.ts
const mockStorePath = path.join(__dirname, '..', 'src', 'services', 'mockStore.ts');
if (fs.existsSync(mockStorePath)) {
  let code = fs.readFileSync(mockStorePath, 'utf8');
  const startMarker = 'export const INITIAL_STUDENTS: StudentProfile[] = [';
  const endMarker = 'export const INITIAL_TEAMS: Team[] = [';
  const sIdx = code.indexOf(startMarker);
  const eIdx = code.indexOf(endMarker);
  if (sIdx !== -1 && eIdx !== -1) {
    code = code.substring(0, sIdx) + 'export const INITIAL_STUDENTS: StudentProfile[] = [];\n\n' + code.substring(eIdx);
    code = code.replace("currentStudentId: string = 'student-alex';", "currentStudentId: string = '';");
    code = code.replace(
      'if (parsed.students) this.students = parsed.students;',
      'if (parsed.students) this.students = parsed.students.filter((s: any) => !s.uid.startsWith("student-"));'
    );
    fs.writeFileSync(mockStorePath, code, 'utf8');
    console.log('✓ Cleared INITIAL_STUDENTS and built-in personas from src/services/mockStore.ts');
  } else {
    console.warn('Could not locate markers in mockStore.ts');
  }
}

// 2. Update src/pages/LoginPage.tsx
const loginPagePath = path.join(__dirname, '..', 'src', 'pages', 'LoginPage.tsx');
if (fs.existsSync(loginPagePath)) {
  let loginCode = fs.readFileSync(loginPagePath, 'utf8');
  
  // Remove the Quick Persona 1-Click Helper block
  const helperStart = loginCode.indexOf('{/* Quick Persona 1-Click Helper */}');
  const helperEnd = loginCode.indexOf('{/* Continue with Google */}', helperStart);
  if (helperStart !== -1 && helperEnd !== -1) {
    loginCode = loginCode.substring(0, helperStart) + loginCode.substring(helperEnd);
    console.log('✓ Removed Quick Persona 1-Click Helper from LoginPage.tsx');
  }

  // Update Google button to not login as mock student
  loginCode = loginCode.replace(
    'onClick={() => handleQuickLogin(mockStore.getAllStudents()[0].uid)}',
    'onClick={() => { setError("Please sign in or create an account using your email and password below."); }}'
  );

  fs.writeFileSync(loginPagePath, loginCode, 'utf8');
  console.log('✓ Updated LoginPage.tsx to remove persona shortcuts');
}

// 3. Update src/context/AuthContext.tsx
const authContextPath = path.join(__dirname, '..', 'src', 'context', 'AuthContext.tsx');
if (fs.existsSync(authContextPath)) {
  let authCode = fs.readFileSync(authContextPath, 'utf8');
  // Remove switchDemoPersona from interface and implementation
  authCode = authCode.replace('switchDemoPersona: (studentId: string) => void;\n', '');
  authCode = authCode.replace(/const switchDemoPersona = [\s\S]*?};\n\n/, '');
  authCode = authCode.replace('switchDemoPersona,\n', '');
  fs.writeFileSync(authContextPath, authCode, 'utf8');
  console.log('✓ Removed switchDemoPersona from src/context/AuthContext.tsx');
}

// 4. Update src/components/common/Navbar.tsx
const navbarPath = path.join(__dirname, '..', 'src', 'components/common/Navbar.tsx');
if (fs.existsSync(navbarPath)) {
  let navCode = fs.readFileSync(navbarPath, 'utf8');
  navCode = navCode.replace('const { currentUser, studentProfile, logout, switchDemoPersona, isConfigured } = useAuth();', 'const { currentUser, studentProfile, logout, isConfigured } = useAuth();');
  navCode = navCode.replace('const [personaSelectorOpen, setPersonaSelectorOpen] = useState(false);\n', '');
  fs.writeFileSync(navbarPath, navCode, 'utf8');
  console.log('✓ Cleaned Navbar.tsx');
}
