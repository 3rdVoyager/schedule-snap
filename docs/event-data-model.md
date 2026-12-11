# Event Data Model

This document describes the shape of the scheduling data used by the app.

The current model uses a fixed calendar date range for every event. Recurring
availability is a possible future feature, but it is not part of the current
model.

## Current event shape

New events should contain:

```js
{
  id: 1733760000000,
  title: "Team meeting",
  description: "Find a time next week",
  startDate: "2026-12-14",
  endDate: "2026-12-20",
  responses: []
}
```

### Event fields

- `id`: A number used to identify the event. It currently comes from `Date.now()`.
- `title`: The event or poll title.
- `description`: Optional context shown to participants.
- `startDate`: The first date in the inclusive calendar range.
- `endDate`: The last date in the inclusive calendar range.
- `responses`: An array of participant responses.

Dates use the `YYYY-MM-DD` format so they can be stored safely in JSON and
localStorage.

## Participant responses

Each participant response has a name and selected date-time slots:

```js
{
  name: "Alex",
  times: [
    "2026-12-14 09:00 - 10:00",
    "2026-12-16 14:00 - 15:00"
  ]
}
```

The `times` array uses one string per selected slot. The date is included
because the same time can be selected on different dates:

```text
2026-12-14 09:00 - 10:00
2026-12-15 09:00 - 10:00
```

These are different slots.

## Example event with responses

An event uses actual calendar dates for both its grid and participant responses.

```js
{
  id: 1733760000000,
  title: "December planning meeting",
  description: "Find a time during the planning week",
  startDate: "2026-12-14",
  endDate: "2026-12-20",
  responses: [
    {
      name: "Alex",
      times: [
        "2026-12-14 09:00 - 10:00",
        "2026-12-18 14:00 - 15:00"
      ]
    }
  ]
}
```

## Update rules

When a participant selects a slot:

1. Find the matching event by `id`.
2. Find the participant's response by `name`.
3. If the slot is not selected, add it to `times`.
4. If the slot is already selected, remove it from `times`.
