import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:google_fonts/google_fonts.dart';
import 'screens/login_screen.dart';
import 'screens/dashboard_screen.dart';
import 'screens/transfer_screen.dart';
import 'screens/cards_screen.dart';
import 'screens/chat_screen.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  
  SystemChrome.setPreferredOrientations([
    DeviceOrientation.portraitUp,
    DeviceOrientation.portraitDown,
  ]);
  
  runApp(const CYB3RBankApp());
}

class CYB3RBankApp extends StatelessWidget {
  const CYB3RBankApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CYB3R Bank',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        brightness: Brightness.dark,
        scaffoldBackgroundColor: const Color(0xFF050814),
        primaryColor: const Color(0xFF00ff9f),
        colorScheme: const ColorScheme.dark(
          primary: Color(0xFF00ff9f),
          secondary: Color(0xFF00d9ff),
          background: Color(0xFF050814),
          surface: Color(0xFF0a0e27),
        ),
        textTheme: GoogleFonts.orbitronTextTheme(
          ThemeData.dark().textTheme,
        ).apply(
          bodyColor: const Color(0xFF00ff9f),
          displayColor: const Color(0xFF00ff9f),
        ),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF0a0e27),
          elevation: 0,
          systemOverlayStyle: SystemUiOverlayStyle.light,
        ),
      ),
      initialRoute: '/',
      routes: {
        '/': (context) => const LoginScreen(),
        '/dashboard': (context) => const DashboardScreen(),
        '/transfer': (context) => const TransferScreen(),
        '/cards': (context) => const CardsScreen(),
        '/chat': (context) => const ChatScreen(),
      },
    );
  }
}
