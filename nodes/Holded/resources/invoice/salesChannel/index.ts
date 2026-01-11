import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { holdedApiRequest } from '../../../shared/transport';

export const salesChannelOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['salesChannel'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new sales channel',
				action: 'Create a sales channel',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a sales channel',
				action: 'Delete a sales channel',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a sales channel by ID',
				action: 'Get a sales channel',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many sales channels',
				action: 'Get many sales channels',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a sales channel',
				action: 'Update a sales channel',
			},
		],
		default: 'getAll',
	},
];

export const salesChannelFields: INodeProperties[] = [
	// ----------------------------------
	//         salesChannel:create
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
				resource: ['salesChannel'],
				operation: ['create'],
			},
		},
		description: 'Name of the sales channel',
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
				resource: ['salesChannel'],
				operation: ['create'],
			},
		},
		description: 'Description of the sales channel',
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
				resource: ['salesChannel'],
				operation: ['create'],
			},
		},
		description: 'Account number for the sales channel',
	},

	// ----------------------------------
	//         salesChannel:get/delete/update
	// ----------------------------------
	{
		displayName: 'Sales Channel ID',
		name: 'salesChannelId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['salesChannel'],
				operation: ['get', 'delete', 'update'],
			},
		},
		description: 'The ID of the sales channel',
	},

	// ----------------------------------
	//         salesChannel:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['salesChannel'],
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
				resource: ['salesChannel'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         salesChannel:update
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
				resource: ['salesChannel'],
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

export async function executeSalesChannelOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const name = this.getNodeParameter('name', index) as string;
		const desc = this.getNodeParameter('desc', index) as string;
		const accountNum = this.getNodeParameter('accountNum', index) as number;

		const body: IDataObject = { name, desc, accountNum };

		return holdedApiRequest.call(this, 'POST', '/api/invoicing/v1/saleschannels', body);
	}

	if (operation === 'get') {
		const salesChannelId = this.getNodeParameter('salesChannelId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/saleschannels/${salesChannelId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;
		const response = await holdedApiRequest.call(this, 'GET', '/api/invoicing/v1/saleschannels');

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
		const salesChannelId = this.getNodeParameter('salesChannelId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		return holdedApiRequest.call(this, 'PUT', `/api/invoicing/v1/saleschannels/${salesChannelId}`, updateFields);
	}

	if (operation === 'delete') {
		const salesChannelId = this.getNodeParameter('salesChannelId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/invoicing/v1/saleschannels/${salesChannelId}`);
	}

	return {};
}
