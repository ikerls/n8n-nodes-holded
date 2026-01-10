import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { holdedApiRequest } from '../../../shared/transport';

export const treasuryOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['treasury'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new treasury account',
				action: 'Create a treasury account',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a treasury account by ID',
				action: 'Get a treasury account',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many treasury accounts',
				action: 'Get many treasury accounts',
			},
		],
		default: 'getAll',
	},
];

export const treasuryFields: INodeProperties[] = [
	// ----------------------------------
	//         treasury:create
	// ----------------------------------
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['treasury'],
				operation: ['create'],
			},
		},
		description: 'Name of the treasury account',
	},
	{
		displayName: 'Type',
		name: 'type',
		type: 'options',
		required: true,
		options: [
			{ name: 'Bank', value: 'bank' },
			{ name: 'Cash', value: 'cash' },
		],
		default: 'bank',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['treasury'],
				operation: ['create'],
			},
		},
		description: 'Type of treasury account',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['treasury'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Account Number',
				name: 'accountNumber',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Balance',
				name: 'balance',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Bank',
				name: 'bank',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Bank Name',
				name: 'bankname',
				type: 'string',
				default: '',
			},
			{
				displayName: 'IBAN',
				name: 'iban',
				type: 'string',
				default: '',
			},
			{
				displayName: 'SWIFT',
				name: 'swift',
				type: 'string',
				default: '',
			},
		],
	},

	// ----------------------------------
	//         treasury:get
	// ----------------------------------
	{
		displayName: 'Treasury ID',
		name: 'treasuryId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['treasury'],
				operation: ['get'],
			},
		},
		description: 'The ID of the treasury account',
	},

	// ----------------------------------
	//         treasury:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['treasury'],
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
				api: ['invoice'],
				resource: ['treasury'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},
];

export async function executeTreasuryOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const name = this.getNodeParameter('name', index) as string;
		const type = this.getNodeParameter('type', index) as string;
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		const body: IDataObject = { name, type, ...additionalFields };

		return holdedApiRequest.call(this, 'POST', '/api/invoicing/v1/treasury', body);
	}

	if (operation === 'get') {
		const treasuryId = this.getNodeParameter('treasuryId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/treasury/${treasuryId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;
		const response = await holdedApiRequest.call(this, 'GET', '/api/invoicing/v1/treasury');

		if (Array.isArray(response)) {
			if (returnAll) {
				return response;
			}
			const limit = this.getNodeParameter('limit', index) as number;
			return response.slice(0, limit);
		}

		return response;
	}

	return {};
}
