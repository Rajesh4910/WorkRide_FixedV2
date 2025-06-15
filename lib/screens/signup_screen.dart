import 'package:flutter/material.dart';
import 'constants.dart';
import 'preference_selection_screen.dart';

class SignUpScreen extends StatelessWidget {
  final String country;
  final String currency;

  const SignUpScreen({
    super.key,
    required this.country,
    required this.currency,
  });

  void _signIn(BuildContext context) {
    Navigator.pushReplacement(
      context,
      MaterialPageRoute(
        builder: (context) => PreferenceSelectionScreen(
          country: country,
          currency: currency,
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        backgroundColor: AppColors.primary,
        title: const Text("Sign Up", style: TextStyle(color: Colors.white)),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const SizedBox(height: 40),
            const Text(
              "Sign up with",
              style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 30),
            _socialButton(context, "Google", Icons.g_mobiledata),
            const SizedBox(height: 12),
            _socialButton(context, "Facebook", Icons.facebook),
            const SizedBox(height: 12),
            _socialButton(context, "Apple ID", Icons.apple),
          ],
        ),
      ),
    );
  }

  Widget _socialButton(BuildContext context, String label, IconData icon) {
    return ElevatedButton.icon(
      icon: Icon(icon),
      label: Text(label),
      onPressed: () => _signIn(context),
      style: ElevatedButton.styleFrom(
        backgroundColor: AppColors.button,
        foregroundColor: AppColors.buttonText,
        minimumSize: const Size(double.infinity, 50),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      ),
    );
  }
}
