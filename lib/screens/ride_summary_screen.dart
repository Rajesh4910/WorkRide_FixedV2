import 'package:flutter/material.dart';
import 'home_dashboard_screen.dart';
import 'constants.dart';

class RideSummaryScreen extends StatelessWidget {
  final String start;
  final String destination;
  final String date;
  final String time;
  final String carModel;
  final String carColor;
  final int seats;
  final bool isFreeRide;
  final String costPerPassenger;
  final String phone;
  final String genderPreference;
  final List<String> repeatDays;
  final bool smokingAllowed;
  final String bankAccount;

  const RideSummaryScreen({
    super.key,
    required this.start,
    required this.destination,
    required this.date,
    required this.time,
    required this.carModel,
    required this.carColor,
    required this.seats,
    required this.isFreeRide,
    required this.costPerPassenger,
    required this.phone,
    required this.genderPreference,
    required this.repeatDays,
    required this.smokingAllowed,
    required this.bankAccount,
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        backgroundColor: AppColors.primary,
        title:
            const Text("Ride Summary", style: TextStyle(color: Colors.white)),
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Center(
              child: Column(
                children: [
                  const SizedBox(height: 20),
                  TweenAnimationBuilder<double>(
                    tween: Tween(begin: 0, end: 1),
                    duration: const Duration(seconds: 2),
                    builder: (context, value, child) => Opacity(
                      opacity: value,
                      child: Transform.scale(
                        scale: value,
                        child: const Column(
                          children: [
                            Icon(Icons.check_circle,
                                size: 80, color: Colors.green),
                            SizedBox(height: 12),
                            Text(
                              "Thank you!",
                              style: TextStyle(
                                  fontSize: 26, fontWeight: FontWeight.bold),
                            ),
                            SizedBox(height: 8),
                            Text(
                              "Your ride has been successfully hosted.",
                              style: TextStyle(fontSize: 16),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 24),
                ],
              ),
            ),
            Expanded(
              child: ListView(
                children: [
                  _buildInfo("Start Location", start),
                  _buildInfo("Destination", destination),
                  _buildInfo("Date", date),
                  _buildInfo("Time", time),
                  _buildInfo("Car Model", carModel),
                  _buildInfo("Car Color", carColor),
                  _buildInfo("Seats Available", '$seats'),
                  _buildInfo("Free Ride", isFreeRide ? 'Yes' : 'No'),
                  if (!isFreeRide)
                    _buildInfo("Cost per Passenger", costPerPassenger),
                  if (phone.isNotEmpty) _buildInfo("Phone (Private)", phone),
                  _buildInfo("Preferred Gender", genderPreference),
                  _buildInfo("Repeat Ride Days",
                      repeatDays.isEmpty ? 'None' : repeatDays.join(", ")),
                  _buildInfo("Smoking Allowed", smokingAllowed ? 'Yes' : 'No'),
                  _buildInfo("Bank Account", bankAccount),
                  _buildInfo("Account Number", "XXXX-XXXX-XXXX"),
                  _buildInfo("Bank Name", "Sample Bank"),
                  _buildInfo("IFSC / IBAN", "SBIN0001234"),
                ],
              ),
            ),
            const SizedBox(height: 20),
            SizedBox(
              width: double.infinity,
              height: 50,
              child: ElevatedButton.icon(
                icon: const Icon(Icons.home),
                label: const Text("Go to Home", style: TextStyle(fontSize: 18)),
                onPressed: () {
                  Navigator.pushAndRemoveUntil(
                    context,
                    MaterialPageRoute(
                        builder: (context) => const HomeDashboardScreen()),
                    (route) => false,
                  );
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.button,
                  foregroundColor: AppColors.buttonText,
                  shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12)),
                ),
              ),
            )
          ],
        ),
      ),
    );
  }

  Widget _buildInfo(String label, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6.0),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text("$label: ", style: const TextStyle(fontWeight: FontWeight.bold)),
          Expanded(child: Text(value)),
        ],
      ),
    );
  }
}
