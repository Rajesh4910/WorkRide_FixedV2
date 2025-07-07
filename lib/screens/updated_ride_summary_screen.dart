import 'package:flutter/material.dart';

class RideSummaryScreen extends StatelessWidget {
  final String start;
  final String destination;
  final String date;
  final String time;
  final String carModel;
  final String carColor;
  final bool isFreeRide;
  final String costPerPassenger;
  final int seats;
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
    required this.isFreeRide,
    required this.costPerPassenger,
    required this.seats,
    required this.phone,
    required this.genderPreference,
    required this.repeatDays,
    required this.smokingAllowed,
    required this.bankAccount,
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Ride Summary')),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: ListView(
          children: [
            _buildSummaryRow('From', start),
            _buildSummaryRow('To', destination),
            _buildSummaryRow('Date', date),
            _buildSummaryRow('Time', time),
            _buildSummaryRow('Car Model', carModel),
            _buildSummaryRow('Car Color', carColor),
            _buildSummaryRow('Seats Available', seats.toString()),
            _buildSummaryRow('Ride Type', isFreeRide ? 'Free' : 'Paid'),
            if (!isFreeRide)
              _buildSummaryRow('Cost per Passenger', costPerPassenger),
            _buildSummaryRow('Phone', phone),
            _buildSummaryRow('Gender Preference', genderPreference),
            _buildSummaryRow('Smoking Allowed', smokingAllowed ? 'Yes' : 'No'),
            _buildSummaryRow('Repeat Days',
                repeatDays.isEmpty ? 'None' : repeatDays.join(', ')),
            const SizedBox(height: 24),
            ElevatedButton.icon(
              onPressed: () {
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('Ride Submitted Successfully!')),
                );
              },
              icon: const Icon(Icons.check),
              label: const Text('Finish'),
            )
          ],
        ),
      ),
    );
  }

  Widget _buildSummaryRow(String title, String value) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8.0),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
          Flexible(child: Text(value, textAlign: TextAlign.right)),
        ],
      ),
    );
  }
}
