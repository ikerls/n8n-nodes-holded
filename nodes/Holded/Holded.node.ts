import {
	NodeConnectionTypes,
	type IExecuteFunctions,
	type INodeType,
	type INodeTypeDescription,
	type INodeExecutionData,
} from 'n8n-workflow';
import {
	employeeOperations,
	employeeFields,
	executeEmployeeOperation,
} from './resources/team/employee';
import {
	timeTrackingOperations,
	timeTrackingFields,
	executeTimeTrackingOperation,
} from './resources/team/timeTracking';
import {
	projectOperations,
	projectFields,
	executeProjectOperation,
} from './resources/projects/project';
import {
	taskOperations,
	taskFields,
	executeTaskOperation,
} from './resources/projects/task';
import {
	projectTimeTrackingOperations,
	projectTimeTrackingFields,
	executeProjectTimeTrackingOperation,
} from './resources/projects/projectTimeTracking';
import {
	dailyLedgerOperations,
	dailyLedgerFields,
	executeDailyLedgerOperation,
} from './resources/accounting/dailyLedger';
import {
	chartOfAccountsOperations,
	chartOfAccountsFields,
	executeChartOfAccountsOperation,
} from './resources/accounting/chartOfAccounts';
import {
	invoiceResources,
	invoiceOperations,
	invoiceFields,
	executeInvoiceOperation,
} from './resources/invoice';
import {
	funnelOperations,
	funnelFields,
	executeFunnelOperation,
} from './resources/crm/funnel';
import {
	leadOperations,
	leadFields,
	executeLeadOperation,
} from './resources/crm/lead';
import {
	eventOperations,
	eventFields,
	executeEventOperation,
} from './resources/crm/event';
import {
	bookingOperations,
	bookingFields,
	executeBookingOperation,
} from './resources/crm/booking';

export class Holded implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Holded',
		name: 'holded',
		icon: 'file:holded.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with Holded API',
		defaults: {
			name: 'Holded',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'holdedApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.holded.com',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'API',
				name: 'api',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Accounting',
						value: 'accounting',
						description: 'Manage daily ledger and chart of accounts',
					},
					{
						name: 'CRM',
						value: 'crm',
						description: 'Manage funnels, leads, events, and bookings',
					},
					{
						name: 'Invoice',
						value: 'invoice',
						description: 'Manage contacts, products, documents, payments, and more',
					},
					{
						name: 'Projects',
						value: 'projects',
						description: 'Manage projects, tasks, and time tracking',
					},
					{
						name: 'Team',
						value: 'team',
						description: 'Manage employees and time tracking',
					},
				],
				default: 'invoice',
				description: 'The Holded API to use',
			},
			// Team API Resources
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						api: ['team'],
					},
				},
				options: [
					{
						name: 'Employee',
						value: 'employee',
					},
					{
						name: 'Time Tracking',
						value: 'timeTracking',
					},
				],
				default: 'employee',
			},
			// CRM API Resources
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						api: ['crm'],
					},
				},
				options: [
					{
						name: 'Booking',
						value: 'booking',
					},
					{
						name: 'Event',
						value: 'event',
					},
					{
						name: 'Funnel',
						value: 'funnel',
					},
					{
						name: 'Lead',
						value: 'lead',
					},
				],
				default: 'funnel',
			},
			// Projects API Resources
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						api: ['projects'],
					},
				},
				options: [
					{
						name: 'Project',
						value: 'project',
					},
					{
						name: 'Project Time Tracking',
						value: 'projectTimeTracking',
					},
					{
						name: 'Task',
						value: 'task',
					},
				],
				default: 'project',
			},
			// Accounting API Resources
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						api: ['accounting'],
					},
				},
				options: [
					{
						name: 'Chart of Account',
						value: 'chartOfAccounts',
					},
					{
						name: 'Daily Ledger',
						value: 'dailyLedger',
					},
				],
				default: 'dailyLedger',
			},
			...employeeOperations,
			...employeeFields,
			...timeTrackingOperations,
			...timeTrackingFields,
			...projectOperations,
			...projectFields,
			...taskOperations,
			...taskFields,
			...projectTimeTrackingOperations,
			...projectTimeTrackingFields,
			...dailyLedgerOperations,
			...dailyLedgerFields,
			...chartOfAccountsOperations,
			...chartOfAccountsFields,
			// Invoice API
			invoiceResources,
			...invoiceOperations,
			...invoiceFields,
			// CRM API
			...funnelOperations,
			...funnelFields,
			...leadOperations,
			...leadFields,
			...eventOperations,
			...eventFields,
			...bookingOperations,
			...bookingFields,
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];
		const api = this.getNodeParameter('api', 0) as string;
		const resource = this.getNodeParameter('resource', 0) as string;

		for (let i = 0; i < items.length; i++) {
			try {
				let responseData;

				// Invoice API resources
				if (api === 'invoice') {
					responseData = await executeInvoiceOperation.call(this, i);
				}
				// Team API resources
				else if (resource === 'employee') {
					responseData = await executeEmployeeOperation.call(this, i);
				} else if (resource === 'timeTracking') {
					responseData = await executeTimeTrackingOperation.call(this, i);
				}
				// Projects API resources
				else if (resource === 'project') {
					responseData = await executeProjectOperation.call(this, i);
				} else if (resource === 'task') {
					responseData = await executeTaskOperation.call(this, i);
				} else if (resource === 'projectTimeTracking') {
					responseData = await executeProjectTimeTrackingOperation.call(this, i);
				}
				// Accounting API resources
				else if (resource === 'dailyLedger') {
					responseData = await executeDailyLedgerOperation.call(this, i);
				} else if (resource === 'chartOfAccounts') {
					responseData = await executeChartOfAccountsOperation.call(this, i);
				}
				// CRM API resources
				else if (resource === 'funnel') {
					responseData = await executeFunnelOperation.call(this, i);
				} else if (resource === 'lead') {
					responseData = await executeLeadOperation.call(this, i);
				} else if (resource === 'event') {
					responseData = await executeEventOperation.call(this, i);
				} else if (resource === 'booking') {
					responseData = await executeBookingOperation.call(this, i);
				}

				if (Array.isArray(responseData)) {
					returnData.push(...responseData.map((data) => ({ json: data })));
				} else if (responseData) {
					returnData.push({ json: responseData });
				}
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({ json: { error: (error as Error).message } });
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}
}
