import { fetchDisasterAlerts } from '../src/api/disasterFetcher';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import * as admin from 'firebase-admin';

admin.initializeApp();

export const cronFetchAlerts = onSchedule('every 5 minutes', async (event) => {
    const alert = await fetchDisasterAlerts();
    await admin.firestore().collection('global-alerts').add({
        ...alert,
        createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
});
