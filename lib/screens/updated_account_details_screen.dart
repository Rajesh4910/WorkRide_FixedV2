import 'package:flutter/material.dart';
import 'updated_ride_summary_screen.dart';
import '../constants.dart';

class AccountDetailsScreen extends StatefulWidget {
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

  const AccountDetailsScreen({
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
  });

  @override
  State<AccountDetailsScreen> createState() => _AccountDetailsScreenState();
}

class _AccountDetailsScreenState extends State<AccountDetailsScreen> {
  final _formKey = GlobalKey<FormState>();

  final TextEditingController _accountHolderController =
      TextEditingController();
  final TextEditingController _bankNameController = TextEditingController();
  final TextEditingController _ibanController = TextEditingController();
  final TextEditingController _revolutController = TextEditingController();

  @override
  void dispose() {
    _accountHolderController.dispose();
    _bankNameController.dispose();
    _ibanController.dispose();
    _revolutController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        title: const Text('Account Details'),
        backgroundColor: AppColors.primary,
        foregroundColor: AppColors.buttonText,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Form(
          key: _formKey,
          child: Column(
            children: [
              _buildTextField(_accountHolderController, 'Account Holder Name'),
              _buildTextField(_bankNameController, 'Bank Name'),
              _buildTextField(_ibanController, 'IBAN'),
              _buildTextField(_revolutController, 'Revolut Number'),
              const SizedBox(height: 24),
              ElevatedButton.icon(
                onPressed: () {
                  if (_formKey.currentState!.validate()) {
                    Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (context) => RideSummaryScreen(
                          start: widget.start,
                          destination: widget.destination,
                          date: widget.date,
                          time: widget.time,
                          carModel: widget.carModel,
                          carColor: widget.carColor,
                          seats: widget.seats,
                          isFreeRide: widget.isFreeRide,
                          costPerPassenger: widget.costPerPassenger,
                          phone: widget.phone,
                          genderPreference: widget.genderPreference,
                          repeatDays: widget.repeatDays,
                          smokingAllowed: widget.smokingAllowed,
                          bankAccount: _ibanController.text,
                        ),
                      ),
                    );
                  }
                },
                icon: const Icon(Icons.arrow_forward),
                label: const Text('Continue'),
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.button,
                  foregroundColor: AppColors.buttonText,
                  padding:
                      const EdgeInsets.symmetric(horizontal: 24, vertical: 14),
                  shape: RoundedRectangleBorder(
                    borderRadius: BorderRadius.circular(12),
                  ),
                ),
              )
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildTextField(TextEditingController controller, String label) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: TextFormField(
        controller: controller,
        decoration: InputDecoration(
          labelText: label,
          filled: true,
          fillColor: Colors.white,
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
        ),
        validator: (value) =>
            value == null || value.isEmpty ? 'Required' : null,
      ),
    );
  }
}
