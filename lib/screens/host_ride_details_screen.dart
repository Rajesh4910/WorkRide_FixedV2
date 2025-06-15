import 'package:flutter/material.dart';
import 'package:intl_phone_field/intl_phone_field.dart';
import 'constants.dart';
import 'ride_summary_screen.dart';

class HostRideDetailsScreen extends StatefulWidget {
  const HostRideDetailsScreen({super.key});

  @override
  State<HostRideDetailsScreen> createState() => _HostRideDetailsScreenState();
}

class _HostRideDetailsScreenState extends State<HostRideDetailsScreen> {
  final _formKey = GlobalKey<FormState>();

  final TextEditingController _accountNumberController =
      TextEditingController();
  final TextEditingController _bankNameController = TextEditingController();
  final TextEditingController _ifscController = TextEditingController();
  String? phoneNumber;
  String? selectedGender;
  List<bool> selectedDays = List.generate(7, (index) => false);
  bool smokingAllowed = false;

  void _submitFinalDetails() {
    if (_formKey.currentState!.validate()) {
      showDialog(
        context: context,
        builder: (context) => AlertDialog(
          title: const Text("Location Access"),
          content: const Text("Allow WorkRide to access your location?"),
          actions: [
            TextButton(
              onPressed: () {
                Navigator.of(context).pop();
                _showSuccess();
              },
              child: const Text("Never"),
            ),
            TextButton(
              onPressed: () {
                Navigator.of(context).pop();
                _showSuccess();
              },
              child: const Text("While using the app"),
            ),
            TextButton(
              onPressed: () {
                Navigator.of(context).pop();
                _showSuccess();
              },
              child: const Text("Always"),
            ),
          ],
        ),
      );
    }
  }

  void _showSuccess() {
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(content: Text("Ride Hosted Successfully!")),
    );

    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (context) => RideSummaryScreen(
          start: "Dublin",
          destination: "Cork",
          date: "2025-07-01",
          time: "10:00 AM",
          carModel: "Toyota",
          carColor: "Red",
          seats: 3,
          isFreeRide: true,
          costPerPassenger: "",
          phone: phoneNumber ?? '',
          genderPreference: selectedGender ?? 'No Preference',
          repeatDays: _getSelectedDays(),
          smokingAllowed: smokingAllowed,
          bankAccount: _accountNumberController.text,
        ),
      ),
    );
  }

  List<String> _getSelectedDays() {
    const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return [
      for (int i = 0; i < 7; i++)
        if (selectedDays[i]) weekdays[i]
    ];
  }

  @override
  Widget build(BuildContext context) {
    final genders = ['No Preference', 'Male', 'Female'];
    final genderIcons = [Icons.transgender, Icons.male, Icons.female];
    final weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    return Scaffold(
      appBar: AppBar(
        backgroundColor: AppColors.primary,
        title: const Text("Ride Preferences",
            style: TextStyle(color: Colors.white)),
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Form(
          key: _formKey,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              IntlPhoneField(
                decoration: const InputDecoration(
                  labelText: "Phone Number",
                  border: OutlineInputBorder(),
                ),
                initialCountryCode: 'IE',
                onChanged: (phone) => phoneNumber = phone.completeNumber,
              ),
              const SizedBox(height: 16),
              DropdownButtonFormField<String>(
                value: selectedGender,
                decoration: const InputDecoration(
                  labelText: "Preferred Gender of Riders",
                  border: OutlineInputBorder(),
                ),
                items: List.generate(genders.length, (index) {
                  return DropdownMenuItem(
                    value: genders[index],
                    child: Row(
                      children: [
                        Icon(genderIcons[index], size: 20),
                        const SizedBox(width: 8),
                        Text(genders[index]),
                      ],
                    ),
                  );
                }),
                onChanged: (val) => setState(() => selectedGender = val),
              ),
              const SizedBox(height: 16),
              const Text("Repeat Ride on:"),
              Wrap(
                spacing: 8.0,
                children: List.generate(7, (index) {
                  return FilterChip(
                    label: Text(weekdays[index]),
                    selected: selectedDays[index],
                    onSelected: (bool selected) {
                      setState(() => selectedDays[index] = selected);
                    },
                  );
                }),
              ),
              const SizedBox(height: 16),
              SwitchListTile(
                title: const Text("Smoking Allowed?"),
                value: smokingAllowed,
                onChanged: (val) => setState(() => smokingAllowed = val),
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _accountNumberController,
                decoration: const InputDecoration(
                  labelText: "Account Number",
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _bankNameController,
                decoration: const InputDecoration(
                  labelText: "Bank Name",
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _ifscController,
                decoration: const InputDecoration(
                  labelText: "IFSC / IBAN",
                  border: OutlineInputBorder(),
                ),
              ),
              const SizedBox(height: 30),
              SizedBox(
                width: double.infinity,
                height: 50,
                child: ElevatedButton.icon(
                  icon: const Icon(Icons.check),
                  label: const Text("Submit", style: TextStyle(fontSize: 18)),
                  onPressed: _submitFinalDetails,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: AppColors.button,
                    foregroundColor: AppColors.buttonText,
                    shape: RoundedRectangleBorder(
                        borderRadius: BorderRadius.circular(12)),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
