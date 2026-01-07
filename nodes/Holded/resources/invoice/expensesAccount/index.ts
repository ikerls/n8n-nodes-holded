import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { holdedApiRequest } from '../../../shared/transport';

export const expensesAccountOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['expensesAccount'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new expenses account',
				action: 'Create an expenses account',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete an expenses account',
				action: 'Delete an expenses account',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get an expenses account by ID',
				action: 'Get an expenses account',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many expenses accounts',
				action: 'Get many expenses accounts',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update an expenses account',
				action: 'Update an expenses account',
			},
		],
		default: 'getAll',
	},
];

export const expensesAccountFields: INodeProperties[] = [
	// ----------------------------------
	//         expensesAccount:create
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
				resource: ['expensesAccount'],
				operation: ['create'],
			},
		},
		description: 'Name of the expenses account',
	},
	{
		displayName: 'Description',
		name: 'desc',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['expensesAccount'],
				operation: ['create'],
			},
		},
		description: 'Description of the expenses account',
	},
	{
		displayName: 'Account Number',
		name: 'accountNum',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['expensesAccount'],
				operation: ['create'],
			},
		},
		description: 'Account number for the expenses account',
	},

	// ----------------------------------
	//         expensesAccount:get/delete/update
	// ----------------------------------
	{
		displayName: 'Expenses Account ID',
		name: 'expensesAccountId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['expensesAccount'],
				operation: ['get', 'delete', 'update'],
			},
		},
		description: 'The ID of the expenses account',
	},

	// ----------------------------------
	//         expensesAccount:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['expensesAccount'],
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
				resource: ['expensesAccount'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         expensesAccount:update
	// ----------------------------------
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['expensesAccount'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Color',
				name: 'color',
				type: 'color',
				default: '',
				description: 'Color in hex format (e.g., #FF0000)',
			},
			{
				displayName: 'Description',
				name: 'desc',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
			},
		],
	},
];

export async function executeExpensesAccountOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const name = this.getNodeParameter('name', index) as string;
		const desc = this.getNodeParameter('desc', index) as string;
		const accountNum = this.getNodeParameter('accountNum', index) as number;

		const body: IDataObject = { name, desc, accountNum };

		return holdedApiRequest.call(this, 'POST', '/api/invoicing/v1/expensesaccounts', body);
	}

	if (operation === 'get') {
		const expensesAccountId = this.getNodeParameter('expensesAccountId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/expensesaccounts/${expensesAccountId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;
		const response = await holdedApiRequest.call(this, 'GET', '/api/invoicing/v1/expensesaccounts');

		if (Array.isArray(response)) {
			if (returnAll) {
				return response;
			}
			const limit = this.getNodeParameter('limit', index) as number;
			return response.slice(0, limit);
		}

		return response;
	}

	if (operation === 'update') {
		const expensesAccountId = this.getNodeParameter('expensesAccountId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		return holdedApiRequest.call(this, 'PUT', `/api/invoicing/v1/expensesaccounts/${expensesAccountId}`, updateFields);
	}

	if (operation === 'delete') {
		const expensesAccountId = this.getNodeParameter('expensesAccountId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/invoicing/v1/expensesaccounts/${expensesAccountId}`);
	}

	return {};
}
