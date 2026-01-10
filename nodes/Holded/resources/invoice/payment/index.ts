import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { holdedApiRequest } from '../../../shared/transport';

export const paymentOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['payment'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new payment',
				action: 'Create a payment',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a payment',
				action: 'Delete a payment',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a payment by ID',
				action: 'Get a payment',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many payments',
				action: 'Get many payments',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a payment',
				action: 'Update a payment',
			},
		],
		default: 'getAll',
	},
];

export const paymentFields: INodeProperties[] = [
	// ----------------------------------
	//         payment:create
	// ----------------------------------
	{
		displayName: 'Amount',
		name: 'amount',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['payment'],
				operation: ['create'],
			},
		},
		description: 'Payment amount',
	},
	{
		displayName: 'Date',
		name: 'date',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['payment'],
				operation: ['create'],
			},
		},
		description: 'Payment date (Unix timestamp)',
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
				resource: ['payment'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Bank ID',
				name: 'bankId',
				type: 'string',
				default: '',
				description: 'Treasury account ID',
			},
			{
				displayName: 'Contact ID',
				name: 'contactId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Description',
				name: 'desc',
				type: 'string',
				default: '',
			},
		],
	},

	// ----------------------------------
	//         payment:get/delete/update
	// ----------------------------------
	{
		displayName: 'Payment ID',
		name: 'paymentId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['payment'],
				operation: ['get', 'delete', 'update'],
			},
		},
		description: 'The ID of the payment',
	},

	// ----------------------------------
	//         payment:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['payment'],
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
				resource: ['payment'],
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
				api: ['invoice'],
				resource: ['payment'],
				operation: ['getAll'],
			},
		},
		options: [
			{
				displayName: 'End Timestamp',
				name: 'endtmp',
				type: 'number',
				default: 0,
				description: 'Ending timestamp filter',
			},
			{
				displayName: 'Start Timestamp',
				name: 'starttmp',
				type: 'number',
				default: 0,
				description: 'Starting timestamp filter',
			},
		],
	},

	// ----------------------------------
	//         payment:update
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
				resource: ['payment'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Amount',
				name: 'amount',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Bank ID',
				name: 'bankId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Contact ID',
				name: 'contactId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Date',
				name: 'date',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Description',
				name: 'desc',
				type: 'string',
				default: '',
			},
		],
	},
];

export async function executePaymentOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const amount = this.getNodeParameter('amount', index) as number;
		const date = this.getNodeParameter('date', index) as number;
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		const body: IDataObject = { amount, date, ...additionalFields };

		return holdedApiRequest.call(this, 'POST', '/api/invoicing/v1/payments', body);
	}

	if (operation === 'get') {
		const paymentId = this.getNodeParameter('paymentId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/payments/${paymentId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;
		const filters = this.getNodeParameter('filters', index) as IDataObject;

		const qs: IDataObject = {};
		if (filters.starttmp) qs.starttmp = filters.starttmp;
		if (filters.endtmp) qs.endtmp = filters.endtmp;

		const response = await holdedApiRequest.call(this, 'GET', '/api/invoicing/v1/payments', {}, qs);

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
		const paymentId = this.getNodeParameter('paymentId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		return holdedApiRequest.call(this, 'PUT', `/api/invoicing/v1/payments/${paymentId}`, updateFields);
	}

	if (operation === 'delete') {
		const paymentId = this.getNodeParameter('paymentId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/invoicing/v1/payments/${paymentId}`);
	}

	return {};
}
