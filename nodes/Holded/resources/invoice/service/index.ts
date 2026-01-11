import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { holdedApiRequest } from '../../../shared/transport';

export const serviceOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['service'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new service',
				action: 'Create a service',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a service',
				action: 'Delete a service',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a service by ID',
				action: 'Get a service',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many services',
				action: 'Get many services',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a service',
				action: 'Update a service',
			},
		],
		default: 'getAll',
	},
];

export const serviceFields: INodeProperties[] = [
	// ----------------------------------
	//         service:create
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
				resource: ['service'],
				operation: ['create'],
			},
		},
		description: 'Name of the service',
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
				resource: ['service'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Cost',
				name: 'cost',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Description',
				name: 'desc',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Sales Channel ID',
				name: 'salesChannelId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Subtotal',
				name: 'subtotal',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Tags',
				name: 'tags',
				type: 'json',
				default: '[]',
				description: 'Array of tags. Example: ["tag1", "tag2"].',
			},
			{
				displayName: 'Tax',
				name: 'tax',
				type: 'number',
				default: 0,
				description: 'Tax percentage',
			},
		],
	},

	// ----------------------------------
	//         service:get/delete/update
	// ----------------------------------
	{
		displayName: 'Service ID',
		name: 'serviceId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['service'],
				operation: ['get', 'delete', 'update'],
			},
		},
		description: 'The ID of the service',
	},

	// ----------------------------------
	//         service:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['service'],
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
				resource: ['service'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         service:update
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
				resource: ['service'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Cost',
				name: 'cost',
				type: 'number',
				default: 0,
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
			{
				displayName: 'Sales Channel ID',
				name: 'salesChannelId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Subtotal',
				name: 'subtotal',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Tags',
				name: 'tags',
				type: 'json',
				default: '[]',
				description: 'Array of tags',
			},
			{
				displayName: 'Tax',
				name: 'tax',
				type: 'number',
				default: 0,
			},
		],
	},
];

function parseJsonField(value: unknown): IDataObject | IDataObject[] | string[] | string {
	if (typeof value === 'string') {
		try {
			return JSON.parse(value) as IDataObject | IDataObject[] | string[];
		} catch {
			return value;
		}
	}
	return value as IDataObject | IDataObject[] | string[];
}

export async function executeServiceOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const name = this.getNodeParameter('name', index) as string;
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		const body: IDataObject = { name };

		const simpleFields = ['desc', 'tax', 'subtotal', 'salesChannelId', 'cost'];
		for (const field of simpleFields) {
			if (additionalFields[field] !== undefined && additionalFields[field] !== '') {
				body[field] = additionalFields[field];
			}
		}

		if (additionalFields.tags) {
			body.tags = parseJsonField(additionalFields.tags);
		}

		return holdedApiRequest.call(this, 'POST', '/api/invoicing/v1/services', body);
	}

	if (operation === 'get') {
		const serviceId = this.getNodeParameter('serviceId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/services/${serviceId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;
		const response = await holdedApiRequest.call(this, 'GET', '/api/invoicing/v1/services');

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
		const serviceId = this.getNodeParameter('serviceId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		const body: IDataObject = {};

		const simpleFields = ['name', 'desc', 'tax', 'subtotal', 'salesChannelId', 'cost'];
		for (const field of simpleFields) {
			if (updateFields[field] !== undefined && updateFields[field] !== '') {
				body[field] = updateFields[field];
			}
		}

		if (updateFields.tags) {
			body.tags = parseJsonField(updateFields.tags);
		}

		return holdedApiRequest.call(this, 'PUT', `/api/invoicing/v1/services/${serviceId}`, body);
	}

	if (operation === 'delete') {
		const serviceId = this.getNodeParameter('serviceId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/invoicing/v1/services/${serviceId}`);
	}

	return {};
}
