# Shipment Tracker Demo

A dependency-free demo of a shipment visibility board for small importers, clearing agents and logistics firms.

Each shipment shows:

- Reference, customer and route (e.g. Guangzhou → Nairobi, Mombasa → Kampala)
- Current stage on an 8-step timeline: Order confirmed → At supplier → Shipped → In transit → At port / border → Customs clearance → Out for delivery → Delivered
- Progress percentage and ETA, with **LATE** flagged automatically
- A stage dropdown so operations can update status in one click
- A ready-to-send **WhatsApp update** preview for the customer

Search filters by reference, customer, route or status.

## Run it

Open `index.html` in any browser. No build step, no server, no dependencies.

## Test the logic

```bash
node test.js
```

## Production path

This is a front-end demo with fictional data. In production, stages would be updated by the operations team or fed from carrier / clearing-agent events, data stored in a database, and customer updates sent through the WhatsApp Business API — the same model as a WhatsApp booking system, applied to cargo instead of appointments.
