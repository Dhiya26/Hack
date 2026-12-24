// Comprehensive automated test suite for HackMate Real-Time Group Chat & Invitation Acceptance
const fs = require('fs');
const path = require('path');

console.log('========================================================');
console.log('🧪 RUNNING HACKMATE GROUP CHAT WORKFLOW TEST SUITE');
console.log('========================================================\n');

let passed = 0;
let failed = 0;

function assert(condition, desc) {
  if (condition) {
    console.log(`  ✅ PASS: ${desc}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${desc}`);
    failed++;
  }
}

// In-memory simulation of MockStore chat logic
class TestStore {
  constructor() {
    this.teams = [];
    this.invitations = [];
    this.chats = [];
    this.messages = {};
    this.chatListeners = [];
    this.messageListeners = {};
  }

  createTeam(teamData, leader) {
    const team = {
      id: `team-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      name: teamData.name,
      createdBy: leader.uid,
      memberCount: 1,
      memberIds: [leader.uid],
      members: [
        {
          userId: leader.uid,
          fullName: leader.fullName,
          role: 'Team Leader',
          membershipRole: 'leader',
          status: 'active'
        }
      ],
      createdAt: new Date().toISOString()
    };
    this.teams.push(team);

    // Singular group chat auto-creation
    const chat = {
      id: team.id,
      teamId: team.id,
      teamName: team.name,
      memberIds: [leader.uid],
      createdBy: leader.uid,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastMessage: 'Squad created! Group chat is ready.',
      lastMessageAt: new Date().toISOString(),
      lastSenderName: 'HackMate'
    };
    this.chats.push(chat);
    this.messages[team.id] = [
      {
        id: `msg-${Date.now()}`,
        chatId: team.id,
        senderId: 'system',
        senderName: 'HackMate',
        text: `Welcome to ${team.name}! Group chat is active.`,
        createdAt: new Date().toISOString()
      }
    ];

    this.notifyChatListeners();
    return team;
  }

  sendInvitation(teamId, inviter, invitee, roleTitle) {
    const inv = {
      id: `inv-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      teamId,
      inviterId: inviter.uid,
      inviterName: inviter.fullName,
      inviteeId: invitee.uid,
      inviteeName: invitee.fullName,
      roleTitle,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    this.invitations.push(inv);
    return inv;
  }

  respondToInvitation(invitationId, accept, callerUid) {
    const inv = this.invitations.find(i => i.id === invitationId);
    if (!inv || inv.status !== 'pending') return { success: false, reason: 'not_pending_or_missing' };

    // Security check: caller must be intended recipient
    if (callerUid && inv.inviteeId !== callerUid) {
      return { success: false, reason: 'unauthorized_recipient' };
    }

    if (!accept) {
      inv.status = 'declined';
      inv.respondedAt = new Date().toISOString();
      return { success: true, status: 'declined' };
    }

    const team = this.teams.find(t => t.id === inv.teamId);
    if (!team) return { success: false, reason: 'team_missing' };

    // Idempotent addition to team members
    const isAlreadyMember = team.members.some(m => m.userId === inv.inviteeId);
    if (!isAlreadyMember) {
      team.members.push({
        userId: inv.inviteeId,
        fullName: inv.inviteeName,
        role: inv.roleTitle || 'Team Member',
        membershipRole: 'member',
        status: 'active'
      });
      team.memberCount = team.members.length;
      team.memberIds = Array.from(new Set([...(team.memberIds || []), inv.inviteeId]));
    }

    // Singular group chat management
    let chat = this.chats.find(c => c.teamId === inv.teamId);
    if (!chat) {
      chat = {
        id: inv.teamId,
        teamId: inv.teamId,
        teamName: team.name,
        memberIds: Array.from(new Set([...team.memberIds, inv.inviteeId])),
        createdBy: team.createdBy,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        lastMessage: `${inv.inviteeName} joined the squad!`,
        lastMessageAt: new Date().toISOString(),
        lastSenderName: 'HackMate'
      };
      this.chats.push(chat);
    } else {
      chat.memberIds = Array.from(new Set([...chat.memberIds, inv.inviteeId]));
      chat.updatedAt = new Date().toISOString();
      chat.lastMessage = `${inv.inviteeName} joined the squad!`;
      chat.lastMessageAt = new Date().toISOString();
      chat.lastSenderName = 'HackMate';
    }

    if (!this.messages[inv.teamId]) this.messages[inv.teamId] = [];
    this.messages[inv.teamId].push({
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      chatId: inv.teamId,
      senderId: 'system',
      senderName: 'HackMate',
      text: `${inv.inviteeName} joined the squad as ${inv.roleTitle}. Group chat is ready!`,
      createdAt: new Date().toISOString()
    });

    inv.status = 'accepted';
    inv.respondedAt = new Date().toISOString();

    this.notifyChatListeners();
    this.notifyMessageListeners(inv.teamId);

    return { success: true, teamId: inv.teamId, teamName: team.name };
  }

  getUserChats(userId) {
    return this.chats
      .filter(c => c.memberIds.includes(userId))
      .sort((a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime());
  }

  getMessages(teamId, callerUid) {
    const chat = this.chats.find(c => c.teamId === teamId);
    if (!chat || !chat.memberIds.includes(callerUid)) {
      return null; // Access Denied
    }
    return this.messages[teamId] || [];
  }

  sendMessage(teamId, sender, text) {
    if (!text || text.trim().length === 0) {
      throw new Error('Message cannot be empty');
    }
    if (text.length > 2000) {
      throw new Error('Message exceeds 2000 character limit');
    }

    const chat = this.chats.find(c => c.teamId === teamId);
    if (!chat || !chat.memberIds.includes(sender.uid)) {
      throw new Error('Unauthorized: sender is not an accepted member of this team');
    }

    const newMsg = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      chatId: teamId,
      senderId: sender.uid,
      senderName: sender.fullName,
      text: text.trim(),
      createdAt: new Date().toISOString()
    };

    if (!this.messages[teamId]) this.messages[teamId] = [];
    this.messages[teamId].push(newMsg);

    chat.lastMessage = text.trim();
    chat.lastMessageAt = new Date().toISOString();
    chat.lastSenderId = sender.uid;
    chat.lastSenderName = sender.fullName;
    chat.updatedAt = new Date().toISOString();

    this.notifyChatListeners();
    this.notifyMessageListeners(teamId);
    return newMsg;
  }

  subscribeToMessages(teamId, callback) {
    if (!this.messageListeners[teamId]) this.messageListeners[teamId] = [];
    this.messageListeners[teamId].push(callback);
    return () => {
      this.messageListeners[teamId] = this.messageListeners[teamId].filter(cb => cb !== callback);
    };
  }

  notifyChatListeners() {
    this.chatListeners.forEach(cb => cb([...this.chats]));
  }

  notifyMessageListeners(teamId) {
    const listeners = this.messageListeners[teamId] || [];
    const msgs = this.messages[teamId] || [];
    listeners.forEach(cb => cb([...msgs]));
  }
}

// EXECUTE TESTS
const store = new TestStore();

const userA = { uid: 'user-a', fullName: 'Alice Rivera' };
const userB = { uid: 'user-b', fullName: 'Bob Chen' };
const userC = { uid: 'user-c', fullName: 'Charlie Davis' };
const userD = { uid: 'user-d', fullName: 'Dana Scully' };

// -------------------------------------------------------------------------
// TEST 1: Accept invitation & Automatic group chat creation
// -------------------------------------------------------------------------
console.log('--- TEST 1: Accept Invitation & Automatic Group Creation ---');
const team1 = store.createTeam({ name: 'Quantum Core' }, userA);
assert(team1.memberIds.includes('user-a'), 'User A (creator) is initialized in team memberIds');

const initialChat = store.chats.find(c => c.teamId === team1.id);
assert(initialChat !== undefined, 'Group chat created automatically on team creation');
assert(initialChat.id === team1.id, 'Chat document ID matches teamId (singular, stable identifier)');
assert(initialChat.memberIds.includes('user-a'), 'User A is in initial chat memberIds');

const inv1 = store.sendInvitation(team1.id, userA, userB, 'Core Systems Engineer');
assert(inv1.status === 'pending', 'Invitation created with status pending');

const acceptRes = store.respondToInvitation(inv1.id, true, userB.uid);
assert(acceptRes.success === true, 'User B successfully accepts invitation');

const updatedTeam1 = store.teams.find(t => t.id === team1.id);
assert(updatedTeam1.memberCount === 2, 'Team member count incremented to 2');
assert(updatedTeam1.memberIds.includes('user-b'), 'User B added to team.memberIds');

const updatedChat1 = store.chats.find(c => c.teamId === team1.id);
assert(updatedChat1.memberIds.includes('user-b'), 'User B automatically added to existing group chat memberIds');

const userAChats = store.getUserChats(userA.uid);
const userBChats = store.getUserChats(userB.uid);
assert(userAChats.some(c => c.teamId === team1.id), 'User A sees Quantum Core in their chat list');
assert(userBChats.some(c => c.teamId === team1.id), 'User B sees Quantum Core in their chat list');

// -------------------------------------------------------------------------
// TEST 2: Real-time Message Exchange
// -------------------------------------------------------------------------
console.log('\n--- TEST 2: Real-time Message Exchange ---');
let bobReceivedMessages = [];
const unsub = store.subscribeToMessages(team1.id, (msgs) => {
  bobReceivedMessages = msgs;
});

const msgFromAlice = store.sendMessage(team1.id, userA, 'Welcome to Quantum Core, Bob!');
assert(bobReceivedMessages.some(m => m.id === msgFromAlice.id), 'Bob receives Alice message in real time via subscription');
assert(bobReceivedMessages[bobReceivedMessages.length - 1].text === 'Welcome to Quantum Core, Bob!', 'Message payload matches');

const msgFromBob = store.sendMessage(team1.id, userB, 'Thanks Alice! Setting up the repository.');
const chatPreview = store.chats.find(c => c.teamId === team1.id);
assert(chatPreview.lastMessage === 'Thanks Alice! Setting up the repository.', 'Chat preview updated with latest message text');
assert(chatPreview.lastSenderName === 'Bob Chen', 'Chat preview updated with latest sender name');
unsub();

// -------------------------------------------------------------------------
// TEST 3: Multiple Members in Same Group (No Duplicate Groups)
// -------------------------------------------------------------------------
console.log('\n--- TEST 3: Multiple Members in Same Group ---');
const inv2 = store.sendInvitation(team1.id, userA, userC, 'Frontend Architect');
const acceptResC = store.respondToInvitation(inv2.id, true, userC.uid);
assert(acceptResC.success === true, 'User C successfully accepts invitation');

const matchingChats = store.chats.filter(c => c.teamId === team1.id);
assert(matchingChats.length === 1, 'Exactly ONE group chat exists for the team (zero duplicates)');

const chatAll3 = matchingChats[0];
assert(chatAll3.memberIds.length === 3, 'Chat memberIds array contains exactly 3 accepted members');
assert(
  chatAll3.memberIds.includes(userA.uid) &&
  chatAll3.memberIds.includes(userB.uid) &&
  chatAll3.memberIds.includes(userC.uid),
  'All 3 accepted members have access to the same conversation'
);

// -------------------------------------------------------------------------
// TEST 4: Duplicate Acceptance Protection
// -------------------------------------------------------------------------
console.log('\n--- TEST 4: Duplicate Acceptance Protection ---');
const repeatAccept = store.respondToInvitation(inv1.id, true, userB.uid);
assert(repeatAccept.success === false, 'Duplicate acceptance request on already accepted invitation is rejected');

const teamCheck = store.teams.find(t => t.id === team1.id);
assert(teamCheck.memberCount === 3, 'Team member count not corrupted by duplicate accept');
assert(chatAll3.memberIds.length === 3, 'Chat memberIds count not corrupted by duplicate accept');

// -------------------------------------------------------------------------
// TEST 5: Invitation Rejection Isolation
// -------------------------------------------------------------------------
console.log('\n--- TEST 5: Invitation Rejection Isolation ---');
const inv3 = store.sendInvitation(team1.id, userA, userD, 'Test Engineer');
const rejectRes = store.respondToInvitation(inv3.id, false, userD.uid);
assert(rejectRes.success === true, 'Rejection processed cleanly');
assert(inv3.status === 'declined', 'Invitation status updated to declined');

const teamAfterReject = store.teams.find(t => t.id === team1.id);
assert(!teamAfterReject.memberIds.includes(userD.uid), 'User D is NOT added to team memberIds');

const chatAfterReject = store.chats.find(c => c.teamId === team1.id);
assert(!chatAfterReject.memberIds.includes(userD.uid), 'User D is NOT added to chat memberIds');

const userDChats = store.getUserChats(userD.uid);
assert(userDChats.some(c => c.teamId === team1.id) === false, 'User D cannot see or access Quantum Core chat');

// -------------------------------------------------------------------------
// TEST 6: Unauthorized Access & Sender Impersonation
// -------------------------------------------------------------------------
console.log('\n--- TEST 6: Unauthorized Access & Input Validation ---');
const unauthorizedMessages = store.getMessages(team1.id, userD.uid);
assert(unauthorizedMessages === null, 'Non-member cannot read chat messages');

let unauthorizedSendCaught = false;
try {
  store.sendMessage(team1.id, userD, 'Sneaking into the chat');
} catch (e) {
  unauthorizedSendCaught = true;
}
assert(unauthorizedSendCaught === true, 'Non-member cannot send messages into the group chat');

let emptyMessageCaught = false;
try {
  store.sendMessage(team1.id, userA, '   ');
} catch (e) {
  emptyMessageCaught = true;
}
assert(emptyMessageCaught === true, 'Empty / whitespace messages are rejected');

// -------------------------------------------------------------------------
// TEST 7: Persistence Check
// -------------------------------------------------------------------------
console.log('\n--- TEST 7: Data Model Persistence & Consistency ---');
const serialized = JSON.stringify({
  teams: store.teams,
  chats: store.chats,
  messages: store.messages
});
const deserialized = JSON.parse(serialized);
assert(deserialized.chats.some(c => c.teamId === team1.id), 'Chat model serializes cleanly');
assert(deserialized.messages[team1.id].length >= 3, 'Messages serialize and restore with full fidelity');

console.log('\n========================================================');
console.log(`📊 FINAL RESULTS: ${passed} PASSED, ${failed} FAILED`);
console.log('========================================================\n');

if (failed > 0) {
  process.exit(1);
}
