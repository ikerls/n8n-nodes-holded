import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import {
	holdedApiRequest,
	holdedApiRequestAllItems,
	extractArrayFromResponse,
} from '../../../shared/transport';

export const chartOfAccountsOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['accounting'],
				resource: ['chartOfAccounts'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new accounting account',
				action: 'Create an account',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many accounting accounts',
				action: 'Get many accounts',
			},
		],
		default: 'getAll',
	},
];

export const chartOfAccountsFields: INodeProperties[] = [
	// ----------------------------------
	//         chartOfAccounts:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['accounting'],
				resource: ['chartOfAccounts'],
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
				resource: ['chartOfAccounts'],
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
				resource: ['chartOfAccounts'],
				operation: ['getAll'],
			},
		},
		options: [
			{
				displayName: 'Start Timestamp',
				name: 'starttmp',
				type: 'string',
				default: '',
				description: 'Starting timestamp for filtering accounts',
			},
			{
				displayName: 'End Timestamp',
				name: 'endtmp',
				type: 'string',
				default: '',
				description: 'Ending timestamp for filtering accounts',
			},
			{
				displayName: 'Include Empty',
				name: 'includeEmpty',
				type: 'options',
				options: [
					{
						name: 'No',
						value: 0,
					},
					{
						name: 'Yes',
						value: 1,
					},
				],
				default: 0,
				description: 'Whether to include empty accounts',
			},
		],
	},

	// ----------------------------------
	//         chartOfAccounts:create
	// ----------------------------------
	{
		displayName: 'Prefix',
		name: 'prefix',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['accounting'],
				resource: ['chartOfAccounts'],
				operation: ['create'],
			},
		},
		description: '4 digit prefix of the account to be created',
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
				resource: ['chartOfAccounts'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Name of the account to be created (falls back to parent account name if empty)',
			},
			{
				displayName: 'Color',
				name: 'color',
				type: 'color',
				default: '',
				description: 'Hex code for the account color',
			},
		],
	},
];

export async function executeChartOfAccountsOperation(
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
		if (filters.includeEmpty !== undefined) {
			qs.includeEmpty = filters.includeEmpty;
		}

		if (returnAll) {
			return holdedApiRequestAllItems.call(this, 'GET', '/api/accounting/v1/chartofaccounts', {}, qs);
		}

		const limit = this.getNodeParameter('limit', index) as number;
		const response = await holdedApiRequest.call(
			this,
			'GET',
			'/api/accounting/v1/chartofaccounts',
			{},
			{ ...qs, limit },
		);
		const items = extractArrayFromResponse(response as IDataObject);
		return items.slice(0, limit);
	}

	if (operation === 'create') {
		const prefix = this.getNodeParameter('prefix', index) as number;
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		const body: IDataObject = {
			prefix,
		};

		if (additionalFields.name) {
			body.name = additionalFields.name;
		}
		if (additionalFields.color) {
			body.color = additionalFields.color;
		}

		return holdedApiRequest.call(this, 'POST', '/api/accounting/v1/account', body);
	}

	return {};
}
