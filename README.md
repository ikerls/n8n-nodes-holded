<div align="center">
    <img src="assets/thumbnail.png" alt="N8N Holded Node"/>
</div>

n8n community node for [Holded](https://www.holded.com/) - Integrate your Holded CRM, Invoicing, Projects, Team, and Accounting with n8n workflows.

## Installation

Follow the [n8n community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/).

## Credentials

You'll need your Holded API key (available in your Holded account settings).

## Available APIs

### CRM
- **Funnel** - Manage sales funnels and stages
- **Lead** - Manage leads, notes, tasks, and stages
- **Event** - Schedule and track events
- **Booking** - Manage bookings, locations, and time slots

### Invoice
- **Contact** - Customer and supplier management
- **Contact Group** - Organize contacts
- **Document** - Invoices, quotes, and documents
- **Product** - Product catalog
- **Service** - Service catalog
- **Payment** - Payment tracking
- **Tax** - Tax management
- **Treasury** - Treasury accounts
- **Warehouse** - Warehouse management
- **Sales Channel** - Sales channels
- **Numbering Series** - Document numbering
- **Expenses Account** - Expense accounts

### Projects
- **Project** - Project management
- **Task** - Task tracking
- **Project Time Tracking** - Time entries for projects

### Team
- **Employee** - Employee management
- **Time Tracking** - Employee time tracking (clock in/out, pause/unpause)

### Accounting
- **Daily Ledger** - Ledger entries
- **Chart of Accounts** - Account management

## Usage

All resources support standard CRUD operations (Create, Read, Update, Delete where applicable). Array and object fields use JSON format:
- Arrays: `["item1", "item2"]`
- Objects: `{"key": "value"}`

## Resources

- [Holded API Documentation](https://developers.holded.com)
- [n8n Documentation](https://docs.n8n.io)

## License

[MIT](LICENSE.md)
