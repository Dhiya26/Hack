"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onInvitationCreated = exports.onApplicationCreated = exports.acceptApplication = void 0;
const functions = require("firebase-functions/v1");
const admin = require("firebase-admin");
admin.initializeApp();
const db = admin.firestore();
/**
 * Callable Cloud Function: acceptApplication
 * Atomically verifies team capacity, adds the applicant to team members,
 * updates memberCount, updates application status, and creates a notification.
 */
exports.acceptApplication = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated to process applications.');
    }
    const { teamId, applicationId } = data;
    if (!teamId || !applicationId) {
        throw new functions.https.HttpsError('invalid-argument', 'teamId and applicationId are required.');
    }
    const callerUid = context.auth.uid;
    const teamRef = db.collection('teams').doc(teamId);
    const applicationRef = teamRef.collection('applications').doc(applicationId);
    return db.runTransaction(async (transaction) => {
        const teamDoc = await transaction.get(teamRef);
        if (!teamDoc.exists) {
            throw new functions.https.HttpsError('not-found', 'Team not found.');
        }
        const teamData = teamDoc.data();
        if (teamData.createdBy !== callerUid) {
            throw new functions.https.HttpsError('permission-denied', 'Only the team creator can accept applications.');
        }
        const currentCount = teamData.memberCount || 1;
        const limit = teamData.teamSizeLimit || 4;
        if (currentCount >= limit) {
            throw new functions.https.HttpsError('failed-precondition', `Team has reached maximum capacity of ${limit} members.`);
        }
        const appDoc = await transaction.get(applicationRef);
        if (!appDoc.exists) {
            throw new functions.https.HttpsError('not-found', 'Application not found.');
        }
        const appData = appDoc.data();
        if (appData.status !== 'pending') {
            throw new functions.https.HttpsError('failed-precondition', `Application is already ${appData.status}.`);
        }
        const applicantId = appData.applicantId;
        const memberRef = teamRef.collection('members').doc(applicantId);
        // 1. Add member
        transaction.set(memberRef, {
            userId: applicantId,
            role: appData.roleId || 'Member',
            membershipRole: 'Member',
            joinedAt: admin.firestore.FieldValue.serverTimestamp(),
            status: 'active'
        });
        // 2. Increment team member count
        transaction.update(teamRef, {
            memberCount: admin.firestore.FieldValue.increment(1),
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
        });
        // 3. Mark application accepted
        transaction.update(applicationRef, {
            status: 'accepted',
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
        });
        // 4. Create in-app notification for the applicant
        const notificationRef = db
            .collection('users')
            .doc(applicantId)
            .collection('notifications')
            .doc();
        transaction.set(notificationRef, {
            type: 'application_accepted',
            title: 'Application Accepted! 🎉',
            message: `Your application to join ${teamData.name} has been accepted. Welcome to the team!`,
            actorId: callerUid,
            relatedEntityType: 'team',
            relatedEntityId: teamId,
            isRead: false,
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        });
        return { success: true, teamId, applicantId };
    });
});
/**
 * Trigger: When an application is created, notify the team leader.
 */
exports.onApplicationCreated = functions.firestore
    .document('teams/{teamId}/applications/{applicationId}')
    .onCreate(async (snap, context) => {
    const { teamId } = context.params;
    const appData = snap.data();
    const teamDoc = await db.collection('teams').doc(teamId).get();
    if (!teamDoc.exists)
        return;
    const teamData = teamDoc.data();
    const leaderId = teamData.createdBy;
    // Get applicant name
    const applicantDoc = await db.collection('users').doc(appData.applicantId).get();
    const applicantName = applicantDoc.exists ? applicantDoc.data()?.fullName || 'A student' : 'A student';
    await db
        .collection('users')
        .doc(leaderId)
        .collection('notifications')
        .add({
        type: 'new_application',
        title: 'New Team Application',
        message: `${applicantName} applied to join "${teamData.name}" as ${appData.roleId || 'Teammate'}.`,
        actorId: appData.applicantId,
        relatedEntityType: 'team',
        relatedEntityId: teamId,
        isRead: false,
        createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
});
/**
 * Trigger: When an invitation is created, notify the invitee.
 */
exports.onInvitationCreated = functions.firestore
    .document('invitations/{invitationId}')
    .onCreate(async (snap) => {
    const invData = snap.data();
    const inviteeId = invData.inviteeId;
    const teamDoc = await db.collection('teams').doc(invData.teamId).get();
    const teamName = teamDoc.exists ? teamDoc.data()?.name || 'A team' : 'A team';
    const inviterDoc = await db.collection('users').doc(invData.inviterId).get();
    const inviterName = inviterDoc.exists ? inviterDoc.data()?.fullName || 'A team leader' : 'A team leader';
    await db
        .collection('users')
        .doc(inviteeId)
        .collection('notifications')
        .add({
        type: 'team_invitation',
        title: 'Team Invitation Received! ✉️',
        message: `${inviterName} invited you to join "${teamName}".`,
        actorId: invData.inviterId,
        relatedEntityType: 'team',
        relatedEntityId: invData.teamId,
        isRead: false,
        createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
});
//# sourceMappingURL=index.js.map