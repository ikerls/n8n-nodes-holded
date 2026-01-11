import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import {
	holdedApiRequest,
	holdedApiRequestAllItems,
	extractArrayFromResponse,
} from '../../../shared/transport';

export const funnelOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['funnel'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new funnel',
				action: 'Create a funnel',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a funnel',
				action: 'Delete a funnel',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a funnel by ID',
				action: 'Get a funnel',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many funnels',
				action: 'Get many funnels',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a funnel',
				action: 'Update a funnel',
			},
		],
		default: 'getAll',
	},
];

export const funnelFields: INodeProperties[] = [
	// ----------------------------------
	//         funnel:create
	// ----------------------------------
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['funnel'],
				operation: ['create'],
			},
		},
		description: 'Name of the funnel',
	},

	// ----------------------------------
	//         funnel:get/delete
	// ----------------------------------
	{
		displayName: 'Funnel ID',
		name: 'funnelId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['funnel'],
				operation: ['get', 'delete', 'update'],
			},
		},
		description: 'The ID of the funnel',
	},

	// ----------------------------------
	//         funnel:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['funnel'],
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
				api: ['crm'],
				resource: ['funnel'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         funnel:update
	// ----------------------------------
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['funnel'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Custom Fields',
				name: 'customFields',
				type: 'json',
				default: '[]',
				description: 'Custom fields array. Example: [{"field": "value"}].',
			},
			{
				displayName: 'Labels',
				name: 'labels',
				type: 'json',
				default: '[]',
				description: 'Labels array. Example: [{"labelId": "ID", "labelName": "name", "labelColor": "#33ffff"}].',
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Name of the funnel',
			},
			{
				displayName: 'Preferences',
				name: 'preferences',
				type: 'json',
				default: '{}',
				description: 'Preferences object. Example: {"emails": []}.',
			},
			{
				displayName: 'Stages',
				name: 'stages',
				type: 'json',
				default: '[]',
				description: 'Stages array. Example: [{"stageId": "ID", "key": "key", "name": "name", "desc": "description"}].',
			},
		],
	},
];

export async function executeFunnelOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const name = this.getNodeParameter('name', index) as string;

		const body: IDataObject = { name };

		return holdedApiRequest.call(this, 'POST', '/api/crm/v1/funnels', body);
	}

	if (operation === 'get') {
		const funnelId = this.getNodeParameter('funnelId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/crm/v1/funnels/${funnelId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;

		if (returnAll) {
			return holdedApiRequestAllItems.call(this, 'GET', '/api/crm/v1/funnels');
		}

		const limit = this.getNodeParameter('limit', index) as number;
		const response = await holdedApiRequest.call(this, 'GET', '/api/crm/v1/funnels');
		const items = extractArrayFromResponse(response as IDataObject);
		return items.slice(0, limit);
	}

	if (operation === 'update') {
		const funnelId = this.getNodeParameter('funnelId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		const body: IDataObject = {};

		if (updateFields.name) {
			body.name = updateFields.name;
		}

		// Process JSON fields
		const jsonFields = ['stages', 'labels', 'customFields'];
		for (const field of jsonFields) {
			if (updateFields[field] !== undefined && updateFields[field] !== '[]') {
				let value = updateFields[field];
				if (typeof value === 'string') {
					try {
						value = JSON.parse(value);
					} catch {
						// If parsing fails, ignore
					}
				}
				if (Array.isArray(value) && value.length > 0) {
					body[field] = value;
				}
			}
		}

		// Process preferences
		if (updateFields.preferences !== undefined && updateFields.preferences !== '{}') {
			let preferences = updateFields.preferences;
			if (typeof preferences === 'string') {
				try {
					preferences = JSON.parse(preferences);
				} catch {
					// If parsing fails, ignore
				}
			}
			if (typeof preferences === 'object' && Object.keys(preferences as object).length > 0) {
				body.preferences = preferences;
			}
		}

		return holdedApiRequest.call(this, 'PUT', `/api/crm/v1/funnels/${funnelId}`, body);
	}

	if (operation === 'delete') {
		const funnelId = this.getNodeParameter('funnelId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/crm/v1/funnels/${funnelId}`);
	}

	return {};
}
