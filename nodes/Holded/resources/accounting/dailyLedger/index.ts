import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import {
	holdedApiRequest,
	holdedApiRequestAllItems,
	extractArrayFromResponse,
} from '../../../shared/transport';

export const dailyLedgerOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['accounting'],
				resource: ['dailyLedger'],
			},
		},
		options: [
			{
				name: 'Create Entry',
				value: 'createEntry',
				description: 'Create a new accounting entry',
				action: 'Create an entry',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many daily ledger entries',
				action: 'Get many entries',
			},
		],
		default: 'getAll',
	},
];

export const dailyLedgerFields: INodeProperties[] = [
	// ----------------------------------
	//         dailyLedger:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['accounting'],
				resource: ['dailyLedger'],
				operation: ['getAll'],
			},
		},
		description: 'Whether to return all results or only up to a given limit',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: {
			minValue: 1,
			maxValue: 500,
		},
		default: 50,
		displayOptions: {
			show: {
				api: ['accounting'],
				resource: ['dailyLedger'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: {
				api: ['accounting'],
				resource: ['dailyLedger'],
				operation: ['getAll'],
			},
		},
		options: [
			{
				displayName: 'Start Timestamp',
				name: 'starttmp',
				type: 'string',
				default: '',
				description: 'Starting timestamp for filtering entries',
			},
			{
				displayName: 'End Timestamp',
				name: 'endtmp',
				type: 'string',
				default: '',
				description: 'Ending timestamp for filtering entries',
			},
		],
	},

	// ----------------------------------
	//         dailyLedger:createEntry
	// ----------------------------------
	{
		displayName: 'Date',
		name: 'date',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['accounting'],
				resource: ['dailyLedger'],
				operation: ['createEntry'],
			},
		},
		description: 'Timestamp for entry date',
	},
	{
		displayName: 'Lines',
		name: 'lines',
		type: 'json',
		required: true,
		default: '[]',
		displayOptions: {
			show: {
				api: ['accounting'],
				resource: ['dailyLedger'],
				operation: ['createEntry'],
			},
		},
		description: 'Array of entry lines. Each line must have: account (integer, required), credit (number), debit (number), description (string), tags (array of strings). Example: [{"account": 4000, "credit": 100, "description": "Sale"}].',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['accounting'],
				resource: ['dailyLedger'],
				operation: ['createEntry'],
			},
		},
		options: [
			{
				displayName: 'Notes',
				name: 'notes',
				type: 'string',
				default: '',
				description: 'Entry note',
			},
		],
	},
];

export async function executeDailyLedgerOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;
		const filters = this.getNodeParameter('filters', index) as IDataObject;

		const qs: IDataObject = {};

		if (filters.starttmp) {
			qs.starttmp = filters.starttmp;
		}
		if (filters.endtmp) {
			qs.endtmp = filters.endtmp;
		}

		if (returnAll) {
			return holdedApiRequestAllItems.call(this, 'GET', '/api/accounting/v1/dailyledger', {}, qs);
		}

		const limit = this.getNodeParameter('limit', index) as number;
		const response = await holdedApiRequest.call(
			this,
			'GET',
			'/api/accounting/v1/dailyledger',
			{},
			{ ...qs, limit },
		);
		const items = extractArrayFromResponse(response as IDataObject);
		return items.slice(0, limit);
	}

	if (operation === 'createEntry') {
		const date = this.getNodeParameter('date', index) as number;
		const linesRaw = this.getNodeParameter('lines', index) as string;
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		let lines: IDataObject[];
		if (typeof linesRaw === 'string') {
			try {
				lines = JSON.parse(linesRaw);
			} catch {
				throw new Error('Invalid JSON format for lines parameter');
			}
		} else {
			lines = linesRaw as unknown as IDataObject[];
		}

		const body: IDataObject = {
			date,
			lines,
		};

		if (additionalFields.notes) {
			body.notes = additionalFields.notes;
		}

		return holdedApiRequest.call(this, 'POST', '/api/accounting/v1/entry', body);
	}

	return {};
}
