import 'package:flutter/material.dart';
import 'constants.dart';

class SplashScreen extends StatefulWidget {
  final VoidCallback onComplete;
  final bool skipDelay;

  const SplashScreen({
    super.key,
    required this.onComplete,
    this.skipDelay = false,
  });

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen>
    with SingleTickerProviderStateMixin {
  late AnimationController _controller;
  late Animation<double> _animation;

  @override
  void initState() {
    super.initState();

    print('🟡 SplashScreen started with skipDelay = ${widget.skipDelay}');

    _controller = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 2),
    );

    _animation = CurvedAnimation(parent: _controller, curve: Curves.easeInOut);
    _controller.forward();

    if (widget.skipDelay) {
      print('✅ Splash complete (immediate) — skipDelay is true');
      widget.onComplete();
    } else {
      Future.delayed(const Duration(seconds: 2), () {
        if (mounted) {
          print('✅ Splash complete, navigating to next screen');
          widget.onComplete();
        }
      });
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.background,
      body: Center(
        child: FadeTransition(
          opacity: _animation,
          child: Image.asset(
            'assets/carpool_banner_resized_1080x1920.png',
          ),
        ),
      ),
    );
  }
}
