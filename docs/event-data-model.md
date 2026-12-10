# Event Data Model

This document describes the shape of the scheduling data used by the app.

## Current event shape

New events currently contain:

```js
{
  id: 1733760000000,
  title: "Team meeting",
  type: "indefinite",
  responses: []
}
```

### Event fields

- `id`: A number used to identify the event. It currently comes from `Date.now()`.
- `title`: The event or poll title.
- `type`: Either `"indefinite"` or `"definite"`.
- `responses`: An array of participant responses.

## Participant responses

Each participant response has a name and selected scheduling slots:

```js
{
  name: "Alex",
  times: [
    "Monday 9:00 - 10:00",
    "Wednesday 14:00 - 15:00"
  ]
}
```

The `times` array uses one string per selected slot.

The day is included in the string because the same time can be selected on multiple days:

```text
Monday 9:00 - 10:00
Tuesday 9:00 - 10:00
```

These are different slots.

## Complete indefinite event

An indefinite event searches for recurring availability rather than a specific calendar range.

```js
{
  id: 1733760000000,
  title: "Find a weekly meeting time",
  type: "indefinite",
  period: "week",
  responses: [
    {
      name: "Alex",
      times: [
        "Monday 9:00 - 10:00",
        "Wednesday 14:00 - 15:00"
      ]
    },
    {
      name: "Jordan",
      times: [
        "Monday 9:00 - 10:00"
      ]
    }
  ]
}
```

The planned `period` values are:

```text
day
week
month
```

## Planned definite event

A definite event uses actual calendar dates.

```js
{
  id: 1733760000000,
  title: "December planning meeting",
  type: "definite",
  dateRange: {
    start: "2026-12-09",
    end: "2026-12-16"
  },
  responses: [
    {
      name: "Alex",
      times: [
        "2026-12-09 09:00 - 10:00",
        "2026-12-12 14:00 - 15:00"
      ]
    }
  ]
}
```

Dates are stored as strings in `YYYY-MM-DD` format.

## Update rules

When a participant selects a slot:

1. Find the matching event by `id`.
2. Find the participant's response by `name`.
3. If the slot is not selected, add it to `times`.
4. If the slot is already selected, remove it from `times`.
5. Create new arrays and objects rather than mutating the existing state.

## Future considerations

This model is intentionally simple. Later, the app may replace slot strings with objects:

```js
{
  date: "2026-12-09",
  start: "09:00",
  end: "10:00"
}
```
