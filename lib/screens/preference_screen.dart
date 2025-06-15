import 'package:flutter/material.dart';

class PreferenceScreen extends StatelessWidget {
  const PreferenceScreen({super.key});

  void _onHostRideSelected(BuildContext context) {
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text("Host Ride selected")),
    );
  }

  void _onRequestRideSelected(BuildContext context) {
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text("Request Ride selected")),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Select Your Preference")),
      body: Padding(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text(
              "How would you like to use WorkRide?",
              style: TextStyle(fontSize: 20),
            ),
            const SizedBox(height: 30),
            ElevatedButton(
              onPressed: () => _onHostRideSelected(context),
              style: ElevatedButton.styleFrom(
                minimumSize: const Size(double.infinity, 50),
              ),
              child: const Text("Host Ride"),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: () => _onRequestRideSelected(context),
              style: ElevatedButton.styleFrom(
                minimumSize: const Size(double.infinity, 50),
              ),
              child: const Text("Request Ride"),
            ),
          ],
        ),
      ),
    );
  }
}
