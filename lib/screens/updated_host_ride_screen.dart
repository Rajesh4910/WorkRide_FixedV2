import 'package:flutter/material.dart';
import '../constants.dart';
import 'updated_ride_summary_screen.dart';

class HostRideScreen extends StatefulWidget {
  const HostRideScreen({super.key});

  @override
  State<HostRideScreen> createState() => _HostRideScreenState();
}

class _HostRideScreenState extends State<HostRideScreen> {
  final _formKey = GlobalKey<FormState>();

  final _startLocationController = TextEditingController();
  final _destinationController = TextEditingController();
  final _dateController = TextEditingController();
  final _timeController = TextEditingController();
  final _rideCostController = TextEditingController();
  final _seatsController = TextEditingController();
  final _phoneController = TextEditingController();
  final _genderPrefController = TextEditingController();

  String? _selectedCar;
  String? _selectedColor;
  bool _isFreeRide = false;
  bool _smokingAllowed = false;

  final List<String> _carOptions = [
    'Toyota Corolla',
    'Honda Civic',
    'Tesla Model 3',
    'BMW 3 Series',
    'Ford Focus',
    'Hyundai Elantra',
    'Audi A4',
    'Mercedes C-Class',
    'Nissan Altima',
    'Kia Forte'
  ];

  final Map<String, Color> _colorMap = {
    'Black': Colors.black,
    'White': Colors.white,
    'Blue': Colors.blue,
    'Red': Colors.red,
    'Grey': Colors.grey,
    'Silver': Colors.grey.shade300,
  };

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Host a Ride')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Form(
          key: _formKey,
          child: Column(
            children: [
              _buildTextField(_startLocationController, 'Start Location',
                  Icons.location_on),
              _buildTextField(
                  _destinationController, 'Destination', Icons.flag),
              _buildDateField(_dateController),
              _buildTimeField(_timeController),
              _buildDropdown('Car Type', _carOptions, _selectedCar,
                  (val) => setState(() => _selectedCar = val)),
              _buildColorDropdown(),
              _buildTextField(_phoneController, 'Phone Number', Icons.phone,
                  inputType: TextInputType.phone),
              _buildTextField(
                  _genderPrefController, 'Gender Preference', Icons.people),
              _buildTextField(
                  _seatsController, 'Number of Seats (Max 4)', Icons.event_seat,
                  inputType: TextInputType.number, maxValue: 4),
              SwitchListTile(
                title: const Text('Free Ride'),
                value: _isFreeRide,
                onChanged: (val) {
                  setState(() {
                    _isFreeRide = val;
                    if (_isFreeRide) _rideCostController.clear();
                  });
                },
              ),
              if (!_isFreeRide)
                _buildTextField(
                  _rideCostController,
                  'Cost per Ride (Auto Currency)',
                  Icons.euro,
                  inputType: TextInputType.number,
                ),
              SwitchListTile(
                title: const Text('Smoking Allowed'),
                value: _smokingAllowed,
                onChanged: (val) => setState(() => _smokingAllowed = val),
              ),
              const SizedBox(height: 24),
              ElevatedButton.icon(
                icon: const Icon(Icons.arrow_forward),
                label: const Text('Continue'),
                onPressed: () {
                  if (_formKey.currentState!.validate()) {
                    Navigator.push(
                      context,
                      MaterialPageRoute(
                        builder: (_) => RideSummaryScreen(
                          start: _startLocationController.text,
                          destination: _destinationController.text,
                          date: _dateController.text,
                          time: _timeController.text,
                          carModel: _selectedCar ?? '',
                          carColor: _selectedColor ?? '',
                          isFreeRide: _isFreeRide,
                          costPerPassenger:
                              _isFreeRide ? '0' : _rideCostController.text,
                          seats: int.tryParse(_seatsController.text) ?? 1,
                          phone: _phoneController.text,
                          genderPreference: _genderPrefController.text,
                          repeatDays: const [], // You can enhance later
                          smokingAllowed: _smokingAllowed,
                          bankAccount: 'To be filled', // Optional field for now
                        ),
                      ),
                    );
                  }
                },
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildTextField(
    TextEditingController controller,
    String label,
    IconData icon, {
    TextInputType inputType = TextInputType.text,
    int? maxValue,
  }) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: TextFormField(
        controller: controller,
        keyboardType: inputType,
        decoration: InputDecoration(
          labelText: label,
          prefixIcon: Icon(icon),
          filled: true,
          fillColor: AppColors.textFieldBackground,
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
        ),
        validator: (value) {
          if (value == null || value.isEmpty) return 'Required';
          if (maxValue != null) {
            final parsed = int.tryParse(value);
            if (parsed == null || parsed > maxValue) {
              return 'Maximum allowed is $maxValue';
            }
          }
          return null;
        },
      ),
    );
  }

  Widget _buildDateField(TextEditingController controller) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: TextFormField(
        controller: controller,
        readOnly: true,
        decoration: InputDecoration(
          labelText: 'Date',
          prefixIcon: const Icon(Icons.calendar_today),
          filled: true,
          fillColor: AppColors.textFieldBackground,
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
        ),
        onTap: () async {
          final picked = await showDatePicker(
            context: context,
            initialDate: DateTime.now(),
            firstDate: DateTime.now(),
            lastDate: DateTime(2100),
          );
          if (picked != null) {
            controller.text = picked.toIso8601String().split('T').first;
          }
        },
        validator: (value) =>
            value == null || value.isEmpty ? 'Please select a date' : null,
      ),
    );
  }

  Widget _buildTimeField(TextEditingController controller) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: TextFormField(
        controller: controller,
        readOnly: true,
        decoration: InputDecoration(
          labelText: 'Time',
          prefixIcon: const Icon(Icons.access_time),
          filled: true,
          fillColor: AppColors.textFieldBackground,
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
        ),
        onTap: () async {
          final picked = await showTimePicker(
            context: context,
            initialTime: TimeOfDay.now(),
          );
          if (picked != null) {
            controller.text = picked.format(context);
          }
        },
        validator: (value) =>
            value == null || value.isEmpty ? 'Please select a time' : null,
      ),
    );
  }

  Widget _buildDropdown(String label, List<String> items, String? selected,
      void Function(String?) onChanged) {
    return DropdownButtonFormField<String>(
      value: selected,
      items: items
          .map((item) => DropdownMenuItem(value: item, child: Text(item)))
          .toList(),
      onChanged: onChanged,
      decoration: InputDecoration(
        labelText: label,
        filled: true,
        fillColor: AppColors.textFieldBackground,
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
      ),
      validator: (value) => value == null ? 'Select $label' : null,
    );
  }

  Widget _buildColorDropdown() {
    return DropdownButtonFormField<String>(
      value: _selectedColor,
      items: _colorMap.entries
          .map((entry) => DropdownMenuItem(
                value: entry.key,
                child: Row(
                  children: [
                    CircleAvatar(backgroundColor: entry.value, radius: 8),
                    const SizedBox(width: 10),
                    Text(entry.key),
                  ],
                ),
              ))
          .toList(),
      onChanged: (val) => setState(() => _selectedColor = val),
      decoration: InputDecoration(
        labelText: 'Car Color',
        filled: true,
        fillColor: AppColors.textFieldBackground,
        border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
      ),
      validator: (value) => value == null ? 'Select Car Color' : null,
    );
  }
}
