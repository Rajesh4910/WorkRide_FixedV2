import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import 'constants.dart';
import 'host_ride_details_screen.dart';

class HostRideScreen extends StatefulWidget {
  const HostRideScreen({super.key});

  @override
  State<HostRideScreen> createState() => _HostRideScreenState();
}

class _HostRideScreenState extends State<HostRideScreen> {
  final _formKey = GlobalKey<FormState>();
  final _startController = TextEditingController();
  final _destinationController = TextEditingController();
  final _dateController = TextEditingController();
  final _timeController = TextEditingController();
  final _costController = TextEditingController();

  String? selectedModel;
  String? selectedColor;
  int? selectedSeats;
  bool isFreeRide = true;

  final List<String> carModels = ['Toyota', 'Honda', 'BMW', 'Tesla'];
  final Map<String, Color> carColors = {
    'Red': Colors.red,
    'Blue': Colors.blue,
    'Black': Colors.black,
    'White': Colors.white,
    'Green': Colors.green,
    'Silver': Colors.grey,
  };

  Future<void> _pickDate() async {
    final picked = await showDatePicker(
      context: context,
      firstDate: DateTime.now(),
      lastDate: DateTime(2100),
      initialDate: DateTime.now(),
    );
    if (picked != null) {
      _dateController.text = DateFormat('yyyy-MM-dd').format(picked);
    }
  }

  Future<void> _pickTime() async {
    final picked = await showTimePicker(
      context: context,
      initialTime: TimeOfDay.now(),
    );
    if (picked != null) {
      _timeController.text = picked.format(context);
    }
  }

  void _submitRide() {
    if (_formKey.currentState!.validate()) {
      Navigator.push(
        context,
        MaterialPageRoute(
          builder: (context) => const HostRideDetailsScreen(),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      appBar: AppBar(
        backgroundColor: AppColors.primary,
        title: const Text("Host a Ride", style: TextStyle(color: Colors.white)),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Form(
          key: _formKey,
          child: Column(
            children: [
              _buildTextField(_startController, "Start Location"),
              const SizedBox(height: 16),
              _buildTextField(_destinationController, "Destination"),
              const SizedBox(height: 16),
              _buildDateTimePicker(_dateController, "Select Date", _pickDate),
              const SizedBox(height: 16),
              _buildDateTimePicker(_timeController, "Select Time", _pickTime),
              const SizedBox(height: 16),
              _buildDropdown<String>(
                label: "Car Model",
                value: selectedModel,
                items: carModels,
                onChanged: (val) => setState(() => selectedModel = val),
              ),
              const SizedBox(height: 16),
              DropdownButtonFormField<String>(
                decoration: _inputDecoration("Car Color"),
                value: selectedColor,
                items: carColors.entries.map((entry) {
                  return DropdownMenuItem(
                    value: entry.key,
                    child: Row(
                      children: [
                        Container(
                          width: 20,
                          height: 20,
                          margin: const EdgeInsets.only(right: 10),
                          decoration: BoxDecoration(
                            color: entry.value,
                            borderRadius: BorderRadius.circular(4),
                            border: Border.all(color: Colors.grey),
                          ),
                        ),
                        Text(entry.key),
                      ],
                    ),
                  );
                }).toList(),
                onChanged: (val) => setState(() => selectedColor = val),
                validator: (val) => val == null ? "Select Car Color" : null,
              ),
              const SizedBox(height: 16),
              _buildDropdown<int>(
                label: "Number of Available Seats",
                value: selectedSeats,
                items: List.generate(6, (index) => index + 1),
                onChanged: (val) => setState(() => selectedSeats = val),
              ),
              const SizedBox(height: 16),
              TextFormField(
                controller: _costController,
                enabled: !isFreeRide,
                keyboardType: TextInputType.number,
                decoration: _inputDecoration("Cost per Passenger (Optional)"),
                onChanged: (val) {
                  setState(() {
                    isFreeRide = val.isEmpty;
                  });
                },
              ),
              const SizedBox(height: 16),
              SwitchListTile(
                title: const Text("Free Ride"),
                value: isFreeRide,
                onChanged: (val) {
                  setState(() {
                    isFreeRide = val;
                    if (isFreeRide) _costController.clear();
                  });
                },
              ),
              const SizedBox(height: 30),
              ElevatedButton.icon(
                icon: const Icon(Icons.arrow_forward),
                label: const Text("Continue", style: TextStyle(fontSize: 18)),
                onPressed: _submitRide,
                style: ElevatedButton.styleFrom(
                  backgroundColor: AppColors.button,
                  foregroundColor: AppColors.buttonText,
                  minimumSize: const Size.fromHeight(50),
                  shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(12)),
                  elevation: 8,
                ),
              )
            ],
          ),
        ),
      ),
    );
  }

  InputDecoration _inputDecoration(String label) {
    return InputDecoration(
      labelText: label,
      filled: true,
      fillColor: Colors.white,
      border: OutlineInputBorder(borderRadius: BorderRadius.circular(10)),
    );
  }

  Widget _buildTextField(TextEditingController controller, String label) {
    return TextFormField(
      controller: controller,
      decoration: _inputDecoration(label),
      validator: (val) => val == null || val.isEmpty ? "Enter $label" : null,
    );
  }

  Widget _buildDateTimePicker(
      TextEditingController controller, String label, VoidCallback onTap) {
    return TextFormField(
      controller: controller,
      readOnly: true,
      onTap: onTap,
      decoration: _inputDecoration(label)
          .copyWith(suffixIcon: const Icon(Icons.calendar_today)),
      validator: (val) => val == null || val.isEmpty ? "Select $label" : null,
    );
  }

  Widget _buildDropdown<T>({
    required String label,
    required T? value,
    required List<T> items,
    required void Function(T?) onChanged,
  }) {
    return DropdownButtonFormField<T>(
      decoration: _inputDecoration(label),
      value: value,
      items: items
          .map((item) => DropdownMenuItem<T>(
                value: item,
                child: Text(item.toString()),
              ))
          .toList(),
      onChanged: onChanged,
      validator: (val) => val == null ? "Select $label" : null,
    );
  }
}
