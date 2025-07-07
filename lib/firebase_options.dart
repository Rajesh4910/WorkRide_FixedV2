// File: lib/firebase_options.dart

import 'package:firebase_core/firebase_core.dart';
import 'package:flutter/foundation.dart'
    show defaultTargetPlatform, TargetPlatform, kIsWeb;

class DefaultFirebaseOptions {
  static FirebaseOptions get currentPlatform {
    if (kIsWeb) {
      throw UnsupportedError(
        'Web is not configured. Add Web config if you plan to support web.',
      );
    }
    switch (defaultTargetPlatform) {
      case TargetPlatform.android:
        return android;
      case TargetPlatform.iOS:
        throw UnsupportedError('iOS is not configured.');
      default:
        throw UnsupportedError(
          'DefaultFirebaseOptions are not supported for this platform.',
        );
    }
  }

  static const FirebaseOptions android = FirebaseOptions(
    apiKey: 'AIzaSyCxN4IKwK2Uy2_1z2pm88XOgVAQDTGdlBc',
    appId: '1:617231655026:android:5c7c0d0f4b12a4f35ba2eb',
    messagingSenderId: '617231655026',
    projectId: 'workride-4a320',
    storageBucket: 'workride-4a320.appspot.com',
  );
}
