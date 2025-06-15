import 'package:flutter/material.dart';
import 'host_ride_screen.dart';
import 'constants.dart';

class PreferenceSelectionScreen extends StatelessWidget {
  final String country;
  final String currency;

  const PreferenceSelectionScreen({
    super.key,
    required this.country,
    required this.currency,
  });

  void _navigateToHostRide(BuildContext context) {
    Navigator.pushReplacement(
      context,
      MaterialPageRoute(builder: (context) => const HostRideScreen()),
    );
  }

  void _navigateToRequestRide(BuildContext context) {
    // Placeholder for request ride navigation
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text('Request Ride screen coming soon')),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        backgroundColor: AppColors.primary,
        title: const Text('Select Your Preference', style: TextStyle(color: Colors.white)),
      ),
      body: Padding(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const Text(
              'Would you like to:',
              style: TextStyle(fontSize: 20, fontWeight: FontWeight.w600),
            ),
            const SizedBox(height: 20),
            ElevatedButton.icon(
              icon: const Icon(Icons.directions_car_filled),
              label: const Text('Host a Ride', style: TextStyle(fontSize: 18)),
              style: ElevatedButton.styleFrom(
                backgroundColor: AppColors.button,
                foregroundColor: AppColors.buttonText,
                padding: const EdgeInsets.symmetric(vertical: 16),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                elevation: 5,
              ),
              onPressed: () => _navigateToHostRide(context),
            ),
            const SizedBox(height: 16),
            ElevatedButton.icon(
              icon: const Icon(Icons.local_taxi),
              label: const Text('Request a Ride', style: TextStyle(fontSize: 18)),
              style: ElevatedButton.styleFrom(
                backgroundColor: AppColors.button,
                foregroundColor: AppColors.buttonText,
                padding: const EdgeInsets.symmetric(vertical: 16),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                elevation: 5,
              ),
              onPressed: () => _navigateToRequestRide(context),
            ),
            const SizedBox(height: 40),
            Text(
              'Country: $country\nCurrency: $currency',
              style: const TextStyle(fontSize: 16, color: Colors.grey),
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }
}
