import 'package:flutter/material.dart';

class RideRequestsScreen extends StatelessWidget {
  const RideRequestsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final List<Map<String, String>> rideRequests = [
      {
        'name': 'John Doe',
        'pickup': 'City Center',
        'dropoff': 'Airport',
        'time': '4:30 PM',
        'date': 'June 16',
      },
      {
        'name': 'Jane Smith',
        'pickup': 'Tech Park',
        'dropoff': 'Downtown',
        'time': '9:00 AM',
        'date': 'June 17',
      },
    ];

    return Scaffold(
      appBar: AppBar(
        title: const Text("Ride Requests"),
      ),
      body: ListView.builder(
        itemCount: rideRequests.length,
        itemBuilder: (context, index) {
          final request = rideRequests[index];
          return Card(
            margin: const EdgeInsets.symmetric(vertical: 8, horizontal: 16),
            child: ListTile(
              title: Text(request['name'] ?? ''),
              subtitle: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text("Pickup: ${request['pickup']}"),
                  Text("Drop-off: ${request['dropoff']}"),
                  Text("Date: ${request['date']} at ${request['time']}"),
                ],
              ),
              isThreeLine: true,
              trailing: PopupMenuButton<String>(
                onSelected: (value) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(content: Text("Action: $value")),
                  );
                },
                itemBuilder: (context) => [
                  const PopupMenuItem(value: 'accept', child: Text('Accept')),
                  const PopupMenuItem(value: 'reject', child: Text('Reject')),
                  const PopupMenuItem(value: 'message', child: Text('Message')),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}
