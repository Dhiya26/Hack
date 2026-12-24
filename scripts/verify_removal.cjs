const fs = require('fs');
const rawHtml = fs.readFileSync('home.html', 'utf8');
const html = rawHtml.replace(/\r/g, '');
const checks = [
  ['No persona-card-item in HTML', !html.includes('persona-card-item')],
  ['No Quick Demo — Sign in as Persona', !html.includes('Quick Demo — Sign in as Persona')],
  ['No student-riya login button', !html.includes("handleQuickPersonaLogin('student-riya')")],
  ['No student-alex login button', !html.includes("handleQuickPersonaLogin('student-alex')")],
  ['No switchPersona function', !html.includes('function switchPersona(')],
  ['Has ACADEMIC SUMMARY', html.includes('ACADEMIC SUMMARY')],
  ['Has About Me', html.includes('About Me')],
  ['No STUDENTS[0] occurrences', !html.includes('STUDENTS[0]')],
  ['currentStudentId initialized empty', html.includes("let currentStudentId = '';")],
  ['pendingStudentUid initialized empty', html.includes("let pendingStudentUid = '';")],
  ['Has robust handleAuthLoginSubmit', html.includes('function handleAuthLoginSubmit(e)')],
  ['Has robust handleAuthSignUpSubmit', html.includes('function handleAuthSignUpSubmit(e)')],
  ['Has robust handleSkipWelcome', html.includes('function handleSkipWelcome()')],
  ['authViewSignIn properly closed before SignUp', html.substring(html.indexOf('id="authViewSignIn"'), html.indexOf('id="authViewSignUp"')).includes('</form>\n\n        </div>')],
  ['authViewSignUp is sibling to authViewSignIn', html.indexOf('id="authViewSignIn"') < html.indexOf('id="authViewSignUp"') && !html.substring(html.indexOf('id="authViewSignIn"'), html.indexOf('<!-- TAB 2: CREATE ACCOUNT')).includes('id="authViewSignUp"')],
  ['authViewReset is sibling to authViewSignUp', html.indexOf('id="authViewSignUp"') < html.indexOf('id="authViewReset"') && !html.substring(html.indexOf('id="authViewSignUp"'), html.indexOf('<!-- TAB 3: RESET PASSWORD')).includes('id="authViewReset"')]
];
checks.forEach(([desc, pass]) => console.log((pass ? 'PASS: ' : 'FAIL: ') + desc));
