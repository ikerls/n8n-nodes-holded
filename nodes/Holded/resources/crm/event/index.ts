import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import {
	holdedApiRequest,
	holdedApiRequestAllItems,
	extractArrayFromResponse,
} from '../../../shared/transport';

export const eventOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['event'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new event',
				action: 'Create an event',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete an event',
				action: 'Delete an event',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get an event by ID',
				action: 'Get an event',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many events',
				action: 'Get many events',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update an event',
				action: 'Update an event',
			},
		],
		default: 'getAll',
	},
];

export const eventFields: INodeProperties[] = [
	// ----------------------------------
	//         event:create
	// ----------------------------------
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['event'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Contact ID',
				name: 'contactId',
				type: 'string',
				default: '',
				description: 'ID of the associated contact',
			},
			{
				displayName: 'Contact Name',
				name: 'contactName',
				type: 'string',
				default: '',
				description: 'Name of the associated contact',
			},
			{
				displayName: 'Description',
				name: 'desc',
				type: 'string',
				default: '',
				description: 'Description of the event',
			},
			{
				displayName: 'Duration',
				name: 'duration',
				type: 'number',
				default: 3600,
				description: 'Duration in seconds',
			},
			{
				displayName: 'Funnel ID',
				name: 'funnelId',
				type: 'string',
				default: '',
				description: 'ID of the associated funnel',
			},
			{
				displayName: 'Kind',
				name: 'kind',
				type: 'string',
				default: '',
				description: 'Type of event (e.g., coffee, dinner, meeting)',
			},
			{
				displayName: 'Lead ID',
				name: 'leadId',
				type: 'string',
				default: '',
				description: 'ID of the associated lead',
			},
			{
				displayName: 'Location Description',
				name: 'locationDesc',
				type: 'string',
				default: '',
				description: 'Description of the location',
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Name of the event',
			},
			{
				displayName: 'Start Date',
				name: 'startDate',
				type: 'number',
				default: 0,
				description: 'Start date as Unix timestamp',
			},
			{
				displayName: 'Status',
				name: 'status',
				type: 'number',
				default: 0,
				description: 'Status of the event',
			},
			{
				displayName: 'Tags',
				name: 'tags',
				type: 'json',
				default: '[]',
				description: 'Tags array. Example: ["tag1", "tag2"].',
			},
			{
				displayName: 'User ID',
				name: 'userId',
				type: 'string',
				default: '',
				description: 'ID of the user assigned to the event',
			},
		],
	},

	// ----------------------------------
	//         event:get/delete
	// ----------------------------------
	{
		displayName: 'Event ID',
		name: 'eventId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['event'],
				operation: ['get', 'delete', 'update'],
			},
		},
		description: 'The ID of the event',
	},

	// ----------------------------------
	//         event:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['event'],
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
				resource: ['event'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         event:update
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
				resource: ['event'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Contact ID',
				name: 'contactId',
				type: 'string',
				default: '',
				description: 'ID of the associated contact',
			},
			{
				displayName: 'Contact Name',
				name: 'contactName',
				type: 'string',
				default: '',
				description: 'Name of the associated contact',
			},
			{
				displayName: 'Description',
				name: 'desc',
				type: 'string',
				default: '',
				description: 'Description of the event',
			},
			{
				displayName: 'Duration',
				name: 'duration',
				type: 'number',
				default: 0,
				description: 'Duration in seconds',
			},
			{
				displayName: 'Funnel ID',
				name: 'funnelId',
				type: 'string',
				default: '',
				description: 'ID of the associated funnel',
			},
			{
				displayName: 'Kind',
				name: 'kind',
				type: 'string',
				default: '',
				description: 'Type of event (e.g., coffee, dinner, meeting)',
			},
			{
				displayName: 'Lead ID',
				name: 'leadId',
				type: 'string',
				default: '',
				description: 'ID of the associated lead',
			},
			{
				displayName: 'Location Description',
				name: 'locationDesc',
				type: 'string',
				default: '',
				description: 'Description of the location',
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Name of the event',
			},
			{
				displayName: 'Start Date',
				name: 'startDate',
				type: 'number',
				default: 0,
				description: 'Start date as Unix timestamp',
			},
			{
				displayName: 'Status',
				name: 'status',
				type: 'number',
				default: 0,
				description: 'Status of the event',
			},
			{
				displayName: 'Tags',
				name: 'tags',
				type: 'json',
				default: '[]',
				description: 'Tags array. Example: ["tag1", "tag2"].',
			},
			{
				displayName: 'User ID',
				name: 'userId',
				type: 'string',
				default: '',
				description: 'ID of the user assigned to the event',
			},
		],
	},
];

export async function executeEventOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		const body: IDataObject = {};

		// Process simple fields
		const simpleFields = ['name', 'contactId', 'contactName', 'kind', 'desc', 'startDate', 'duration', 'status', 'locationDesc', 'leadId', 'funnelId', 'userId'];
		for (const field of simpleFields) {
			if (additionalFields[field] !== undefined && additionalFields[field] !== '') {
				body[field] = additionalFields[field];
			}
		}

		// Process tags
		if (additionalFields.tags !== undefined && additionalFields.tags !== '[]') {
			let tags = additionalFields.tags;
			if (typeof tags === 'string') {
				try {
					tags = JSON.parse(tags);
				} catch {
					// If parsing fails, ignore
				}
			}
			if (Array.isArray(tags) && tags.length > 0) {
				body.tags = tags;
			}
		}

		return holdedApiRequest.call(this, 'POST', '/api/crm/v1/events', body);
	}

	if (operation === 'get') {
		const eventId = this.getNodeParameter('eventId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/crm/v1/events/${eventId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;

		if (returnAll) {
			return holdedApiRequestAllItems.call(this, 'GET', '/api/crm/v1/events');
		}

		const limit = this.getNodeParameter('limit', index) as number;
		const response = await holdedApiRequest.call(this, 'GET', '/api/crm/v1/events');
		const items = extractArrayFromResponse(response as IDataObject);
		return items.slice(0, limit);
	}

	if (operation === 'update') {
		const eventId = this.getNodeParameter('eventId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		const body: IDataObject = {};

		// Process simple fields
		const simpleFields = ['name', 'contactId', 'contactName', 'kind', 'desc', 'startDate', 'duration', 'status', 'locationDesc', 'leadId', 'funnelId', 'userId'];
		for (const field of simpleFields) {
			if (updateFields[field] !== undefined && updateFields[field] !== '') {
				body[field] = updateFields[field];
			}
		}

		// Process tags
		if (updateFields.tags !== undefined && updateFields.tags !== '[]') {
			let tags = updateFields.tags;
			if (typeof tags === 'string') {
				try {
					tags = JSON.parse(tags);
				} catch {
					// If parsing fails, ignore
				}
			}
			if (Array.isArray(tags) && tags.length > 0) {
				body.tags = tags;
			}
		}

		return holdedApiRequest.call(this, 'PUT', `/api/crm/v1/events/${eventId}`, body);
	}

	if (operation === 'delete') {
		const eventId = this.getNodeParameter('eventId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/crm/v1/events/${eventId}`);
	}

	return {};
}
