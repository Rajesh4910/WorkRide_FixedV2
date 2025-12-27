# WorkRide (React Native / Expo)

Two-role Uber-like **carpool MVP** in one codebase:
- Host/Driver flow
- Rider/Guest flow

## Prereqs
- Node 18+ recommended
- VS Code
- Expo Go app on your phone (optional)

## Run
```bash
npm install
npx expo start
```

Then:
- Press **a** for Android emulator/device
- Press **i** for iOS simulator (Mac)
- Or scan QR with Expo Go

## Notes
- This is an MVP scaffold (no backend yet).
- Role is saved locally using AsyncStorage.
- Next step: add Firebase Auth + Firestore for rides/requests/messages.
