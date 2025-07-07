import 'package:flutter/material.dart';

class RequestRideScreen extends StatefulWidget {
  const RequestRideScreen({super.key});

  @override
  _RequestRideScreenState createState() => _RequestRideScreenState();
}

class _RequestRideScreenState extends State<RequestRideScreen> {
  final TextEditingController _destinationController = TextEditingController();
  List<Map<String, dynamic>> _availableRides = [];
  final bool _showAccountOptions = false;

  void searchAvailableRides(String destination) {
    print("Searching for: \$destination");
    if (destination.isNotEmpty) {
      setState(() {
        _availableRides = [
          {
            'host': 'John Doe',
            'car': 'Toyota Prius',
            'time': '10:00 AM',
            'date': 'July 3, 2025',
            'isFree': false,
            'cost': 5.00
          },
          {
            'host': 'Jane Smith',
            'car': 'Honda Civic',
            'time': '2:00 PM',
            'date': 'July 3, 2025',
            'isFree': true,
            'cost': 0.00
          },
        ];
      });
    } else {
      setState(() {
        _availableRides = [];
      });
    }
  }

  void showAccountSettings() {
    showModalBottomSheet(
      context: context,
      builder: (context) => Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          ListTile(
            leading: const Icon(Icons.edit),
            title: const Text('Edit Phone/Email/Bank Details'),
            onTap: () {
              // Navigate or open dialog to edit
              Navigator.pop(context);
              ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
                content: Text('Edit account feature coming soon.'),
              ));
            },
          ),
          ListTile(
            leading: const Icon(Icons.delete),
            title: const Text('Delete Account'),
            onTap: () {
              Navigator.pop(context);
              ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
                content: Text('Account deletion in progress...'),
              ));
              // Firebase delete logic goes here
            },
          ),
          ListTile(
            leading: const Icon(Icons.history),
            title: const Text('View Last Activity'),
            onTap: () {
              Navigator.pop(context);
              ScaffoldMessenger.of(context).showSnackBar(const SnackBar(
                content: Text('Last activity log coming soon.'),
              ));
            },
          ),
        ],
      ),
    );
  }

  void sendMessageToHost(String host) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text('Message sent to $host!')),
    );
  }

  void confirmRide(String host, double cost, bool isFree) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(
            isFree ? 'Free ride requested!' : 'Ride requested with €$cost'),
        duration: const Duration(seconds: 2),
      ),
    );
    // Simulate host accepting after delay
    Future.delayed(const Duration(seconds: 3), () {
      showDialog(
        context: context,
        builder: (_) => AlertDialog(
          title: const Text('Ride Confirmed!'),
          content: Text('Host $host has accepted your ride request.'),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(context),
              child: const Text('OK'),
            ),
          ],
        ),
      );
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Request a Ride'),
        actions: [
          IconButton(
            icon: const Icon(Icons.settings),
            onPressed: showAccountSettings,
          )
        ],
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          children: [
            TextField(
              controller: _destinationController,
              decoration: InputDecoration(
                labelText: 'Enter destination',
                suffixIcon: IconButton(
                  icon: const Icon(Icons.search),
                  onPressed: () {
                    searchAvailableRides(_destinationController.text);
                  },
                ),
              ),
            ),
            const SizedBox(height: 20),
            Expanded(
              child: _availableRides.isEmpty
                  ? const Center(child: Text('No rides found'))
                  : ListView.builder(
                      itemCount: _availableRides.length,
                      itemBuilder: (context, index) {
                        final ride = _availableRides[index];
                        return Card(
                          margin: const EdgeInsets.symmetric(vertical: 8),
                          child: ListTile(
                            leading: const Icon(Icons.directions_car),
                            title: Text('${ride['host']} • ${ride['car']}'),
                            subtitle: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text('${ride['date']} at ${ride['time']}'),
                                if (!ride['isFree'])
                                  Text(
                                    'Cost: €${ride['cost'].toStringAsFixed(2)}',
                                  ),
                                if (ride['isFree'])
                                  const Text('Free Ride',
                                      style: TextStyle(color: Colors.green)),
                                TextButton(
                                  onPressed: () =>
                                      sendMessageToHost(ride['host']),
                                  child: const Text('Message Host'),
                                )
                              ],
                            ),
                            trailing: ElevatedButton(
                              child: const Text('Request'),
                              onPressed: () => confirmRide(
                                  ride['host'], ride['cost'], ride['isFree']),
                            ),
                          ),
                        );
                      },
                    ),
            ),
          ],
        ),
      ),
    );
  }
}
