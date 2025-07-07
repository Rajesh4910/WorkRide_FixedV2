import 'package:firebase_auth/firebase_auth.dart';
import 'package:google_sign_in/google_sign_in.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:flutter/material.dart';
import '../screens/preference_selection_screen.dart';
import '../screens/updated_home_dashboard_screen.dart'; // ✅ Confirmed
import '../screens/request_ride_screen.dart';

class AuthService {
  final FirebaseAuth _auth = FirebaseAuth.instance;
  final GoogleSignIn _googleSignIn = GoogleSignIn();

  Future<void> signInWithGoogle({
    required BuildContext context,
    required String selectedCountry,
    required String country,
    required String currency,
  }) async {
    try {
      final GoogleSignInAccount? googleUser = await _googleSignIn.signIn();
      if (googleUser == null) return; // User cancelled login

      final GoogleSignInAuthentication googleAuth =
          await googleUser.authentication;

      final AuthCredential credential = GoogleAuthProvider.credential(
        accessToken: googleAuth.accessToken,
        idToken: googleAuth.idToken,
      );

      final UserCredential userCredential =
          await _auth.signInWithCredential(credential);
      final User? user = userCredential.user;

      if (user != null) {
        final role = await _getUserRole(user.uid);

        if (!context.mounted) return;

        if (role == 'Host') {
          Navigator.pushReplacement(
            context,
            MaterialPageRoute(
              builder: (_) => const UpdatedHomeDashboardScreen(),
            ),
          );
        } else if (role == 'Request') {
          Navigator.pushReplacement(
            context,
            MaterialPageRoute(
              builder: (_) => const RequestRideScreen(),
            ),
          );
        } else {
          Navigator.pushReplacement(
            context,
            MaterialPageRoute(
              builder: (_) => PreferenceSelectionScreen(
                selectedCountry: selectedCountry,
                country: country,
                currency: currency,
              ),
            ),
          );
        }
      }
    } catch (e) {
      debugPrint('Google Sign-In error: $e');

      if (context.mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Sign-In failed. Please try again.')),
        );
      }
    }
  }

  Future<String?> _getUserRole(String uid) async {
    final doc =
        await FirebaseFirestore.instance.collection('users').doc(uid).get();
    if (doc.exists) {
      return doc.data()?['role'] as String?;
    }
    return null;
  }

  Future<void> signOut() async {
    await _auth.signOut();
    await _googleSignIn.signOut();
  }
}
