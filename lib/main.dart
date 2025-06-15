import 'package:flutter/material.dart';
import 'package:firebase_core/firebase_core.dart';
import 'screens/splash_screen.dart';
import 'screens/country_selection_screen.dart';
import 'screens/constants.dart'; // ✅ Use this if constants.dart is in lib/

void main() async {
  WidgetsFlutterBinding.ensureInitialized(); // Required for Firebase init
  await Firebase.initializeApp(); // ✅ Initialize Firebase
  runApp(const WorkRideApp());
}

class WorkRideApp extends StatefulWidget {
  const WorkRideApp({super.key});

  @override
  State<WorkRideApp> createState() => _WorkRideAppState();
}

class _WorkRideAppState extends State<WorkRideApp> {
  bool _showSplash = true;

  void _completeSplash() {
    setState(() {
      _showSplash = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'WorkRide',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        scaffoldBackgroundColor: AppColors.background,
        appBarTheme: const AppBarTheme(
          backgroundColor: AppColors.primary,
          foregroundColor: Colors.white,
        ),
        elevatedButtonTheme: ElevatedButtonThemeData(
          style: ElevatedButton.styleFrom(
            backgroundColor: AppColors.button,
            foregroundColor: AppColors.buttonText,
          ),
        ),
      ),
      home: _showSplash
          ? SplashScreen(onComplete: _completeSplash)
          : const CountrySelectionScreen(),
    );
  }
}
