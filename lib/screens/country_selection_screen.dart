import 'package:flutter/material.dart';
import 'signup_screen.dart';
import 'constants.dart';

class CountrySelectionScreen extends StatefulWidget {
  const CountrySelectionScreen({super.key});

  @override
  State<CountrySelectionScreen> createState() => _CountrySelectionScreenState();
}

class _CountrySelectionScreenState extends State<CountrySelectionScreen> {
  final TextEditingController _searchController = TextEditingController();

  final List<Map<String, String>> countries = [
    {'name': 'Ireland', 'currency': 'EUR', 'flag': '🇮🇪'},
    {'name': 'United States', 'currency': 'USD', 'flag': '🇺🇸'},
    {'name': 'India', 'currency': 'INR', 'flag': '🇮🇳'},
    {'name': 'United Kingdom', 'currency': 'GBP', 'flag': '🇬🇧'},
    {'name': 'Canada', 'currency': 'CAD', 'flag': '🇨🇦'},
    {'name': 'Australia', 'currency': 'AUD', 'flag': '🇦🇺'},
    {'name': 'Germany', 'currency': 'EUR', 'flag': '🇩🇪'},
    {'name': 'France', 'currency': 'EUR', 'flag': '🇫🇷'},
    {'name': 'Japan', 'currency': 'JPY', 'flag': '🇯🇵'},
  ];

  List<Map<String, String>> filteredCountries = [];

  @override
  void initState() {
    super.initState();
    filteredCountries = countries;
    _searchController.addListener(_filterCountries);
  }

  void _filterCountries() {
    final query = _searchController.text.toLowerCase();
    setState(() {
      filteredCountries = countries
          .where((country) => country['name']!.toLowerCase().contains(query))
          .toList();
    });
  }

  void _selectCountry(Map<String, String> country) {
    Navigator.pushReplacement(
      context,
      MaterialPageRoute(
        builder: (context) => SignUpScreen(
          country: country['name']!,
          currency: country['currency']!,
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
        foregroundColor: AppColors.buttonText,
        iconTheme: const IconThemeData(color: AppColors.buttonText),
        title: const Text(
          'Select Your Country',
          style: TextStyle(color: AppColors.buttonText),
        ),
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12.0),
            child: TextField(
              controller: _searchController,
              decoration: InputDecoration(
                hintText: 'Search for country...',
                prefixIcon: const Icon(Icons.search, color: Colors.black),
                filled: true,
                fillColor: Colors.white,
                border: OutlineInputBorder(borderRadius: BorderRadius.circular(12)),
              ),
            ),
          ),
          Expanded(
            child: ListView.builder(
              itemCount: filteredCountries.length,
              itemBuilder: (context, index) {
                final country = filteredCountries[index];
                return Card(
                  margin: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                  elevation: 3,
                  color: Colors.white,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                  child: ListTile(
                    leading: Text(country['flag']!, style: const TextStyle(fontSize: 24)),
                    title: Text(
                      country['name']!,
                      style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                    ),
                    subtitle: Text('Currency: ${country['currency']}'),
                    trailing: const Icon(Icons.arrow_forward_ios, color: Colors.black),
                    onTap: () => _selectCountry(country),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
