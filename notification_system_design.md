# Notification System Design

## Objective

The system fetches notifications from the notification API and displays the top 10 highest-priority unread notifications.

## Priority Rules

Notifications are sorted based on:

1. Result (Highest Priority)
2. Placement
3. Event
4. Others

If two notifications have the same priority, the most recent notification is displayed first.

## Components

### Notification Fetcher

Responsible for fetching notifications from the API endpoint using the provided access token.

### Logger

A reusable logging utility that sends logs to the evaluation logging service.

### Notification Processor

Sorts notifications according to priority and timestamp.

### Display Layer

Displays the top 10 notifications after sorting.

## Algorithm

1. Fetch notifications from API.
2. Assign priority values:

   * Result = 3
   * Placement = 2
   * Event = 1
3. Sort notifications by:

   * Priority (Descending)
   * Timestamp (Descending)
4. Select first 10 notifications.
5. Display the final list.

## Logging Strategy

The system logs:

* Successful API fetch operations
* Processing events
* Errors and exceptions

## Technologies Used

* Node.js
* Axios
* Environment Variables (.env)
* Logging Middleware
