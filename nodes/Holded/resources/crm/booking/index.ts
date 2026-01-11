import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import {
	holdedApiRequest,
	holdedApiRequestAllItems,
	extractArrayFromResponse,
} from '../../../shared/transport';

export const bookingOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
			},
		},
		options: [
			{
				name: 'Cancel',
				value: 'cancel',
				description: 'Cancel a booking',
				action: 'Cancel a booking',
			},
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new booking',
				action: 'Create a booking',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a booking by ID',
				action: 'Get a booking',
			},
			{
				name: 'Get Available Slots',
				value: 'getSlots',
				description: 'Get available time slots for a location',
				action: 'Get available slots',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many bookings',
				action: 'Get many bookings',
			},
			{
				name: 'Get Many Locations',
				value: 'getAllLocations',
				description: 'Get all locations',
				action: 'Get many locations',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a booking',
				action: 'Update a booking',
			},
		],
		default: 'getAll',
	},
];

export const bookingFields: INodeProperties[] = [
	// ----------------------------------
	//         booking:create
	// ----------------------------------
	{
		displayName: 'Location ID',
		name: 'locationId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
				operation: ['create'],
			},
		},
		description: 'ID of the location',
	},
	{
		displayName: 'Service ID',
		name: 'serviceId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
				operation: ['create'],
			},
		},
		description: 'ID of the service',
	},
	{
		displayName: 'Date Time',
		name: 'dateTime',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
				operation: ['create'],
			},
		},
		description: 'Booking date and time as Unix timestamp',
	},
	{
		displayName: 'Timezone',
		name: 'timezone',
		type: 'string',
		required: true,
		default: 'Europe/Madrid',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
				operation: ['create'],
			},
		},
		description: 'Timezone (e.g., Europe/Madrid, Europe/Luxembourg)',
	},
	{
		displayName: 'Language',
		name: 'language',
		type: 'string',
		required: true,
		default: 'es',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
				operation: ['create'],
			},
		},
		description: 'Language code (e.g., es, en)',
	},
	{
		displayName: 'Custom Fields',
		name: 'customFields',
		type: 'json',
		required: true,
		default: '[]',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
				operation: ['create'],
			},
		},
		description: 'Custom fields array. Example: [{"key": "name", "value": "John"}, {"key": "email", "value": "john@example.com"}].',
	},

	// ----------------------------------
	//         booking:get/update/cancel
	// ----------------------------------
	{
		displayName: 'Booking ID',
		name: 'bookingId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
				operation: ['get', 'update', 'cancel'],
			},
		},
		description: 'The ID of the booking',
	},

	// ----------------------------------
	//         booking:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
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
				resource: ['booking'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         booking:getAllLocations
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAllLocations',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
				operation: ['getAllLocations'],
			},
		},
		description: 'Whether to return all results or only up to a given limit',
	},
	{
		displayName: 'Limit',
		name: 'limitLocations',
		type: 'number',
		typeOptions: {
			minValue: 1,
			maxValue: 500,
		},
		default: 50,
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
				operation: ['getAllLocations'],
				returnAllLocations: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         booking:getSlots
	// ----------------------------------
	{
		displayName: 'Location ID',
		name: 'slotLocationId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
				operation: ['getSlots'],
			},
		},
		description: 'ID of the location',
	},
	{
		displayName: 'Service ID',
		name: 'slotServiceId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
				operation: ['getSlots'],
			},
		},
		description: 'ID of the service',
	},
	{
		displayName: 'Day',
		name: 'day',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['booking'],
				operation: ['getSlots'],
			},
		},
		description: 'Day in yyyy-mm-dd format',
	},

	// ----------------------------------
	//         booking:update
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
				resource: ['booking'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Custom Fields',
				name: 'customFields',
				type: 'json',
				default: '[]',
				description: 'Custom fields array. Example: [{"key": "name", "value": "John"}].',
			},
			{
				displayName: 'Date Time',
				name: 'dateTime',
				type: 'number',
				default: 0,
				description: 'Booking date and time as Unix timestamp',
			},
		],
	},
];

export async function executeBookingOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const locationId = this.getNodeParameter('locationId', index) as string;
		const serviceId = this.getNodeParameter('serviceId', index) as string;
		const dateTime = this.getNodeParameter('dateTime', index) as number;
		const timezone = this.getNodeParameter('timezone', index) as string;
		const language = this.getNodeParameter('language', index) as string;
		let customFields = this.getNodeParameter('customFields', index);

		if (typeof customFields === 'string') {
			try {
				customFields = JSON.parse(customFields);
			} catch {
				customFields = [];
			}
		}

		const body: IDataObject = {
			locationId,
			serviceId,
			dateTime,
			timezone,
			language,
			customFields,
		};

		return holdedApiRequest.call(this, 'POST', '/api/crm/v1/bookings', body);
	}

	if (operation === 'get') {
		const bookingId = this.getNodeParameter('bookingId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/crm/v1/bookings/${bookingId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;

		if (returnAll) {
			return holdedApiRequestAllItems.call(this, 'GET', '/api/crm/v1/bookings');
		}

		const limit = this.getNodeParameter('limit', index) as number;
		const response = await holdedApiRequest.call(this, 'GET', '/api/crm/v1/bookings');
		const items = extractArrayFromResponse(response as IDataObject);
		return items.slice(0, limit);
	}

	if (operation === 'getAllLocations') {
		const returnAll = this.getNodeParameter('returnAllLocations', index) as boolean;

		if (returnAll) {
			return holdedApiRequestAllItems.call(this, 'GET', '/api/crm/v1/bookings/locations');
		}

		const limit = this.getNodeParameter('limitLocations', index) as number;
		const response = await holdedApiRequest.call(this, 'GET', '/api/crm/v1/bookings/locations');
		const items = extractArrayFromResponse(response as IDataObject);
		return items.slice(0, limit);
	}

	if (operation === 'getSlots') {
		const locationId = this.getNodeParameter('slotLocationId', index) as string;
		const serviceId = this.getNodeParameter('slotServiceId', index) as string;
		const day = this.getNodeParameter('day', index) as string;

		const qs: IDataObject = {
			serviceId,
			day,
		};

		return holdedApiRequest.call(this, 'GET', `/api/crm/v1/bookings/locations/${locationId}/slots`, {}, qs);
	}

	if (operation === 'update') {
		const bookingId = this.getNodeParameter('bookingId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		const body: IDataObject = {};

		if (updateFields.dateTime !== undefined && updateFields.dateTime !== 0) {
			body.dateTime = updateFields.dateTime;
		}

		if (updateFields.customFields !== undefined && updateFields.customFields !== '[]') {
			let customFields = updateFields.customFields;
			if (typeof customFields === 'string') {
				try {
					customFields = JSON.parse(customFields);
				} catch {
					customFields = [];
				}
			}
			if (Array.isArray(customFields) && customFields.length > 0) {
				body.customFields = customFields;
			}
		}

		return holdedApiRequest.call(this, 'PUT', `/api/crm/v1/bookings/${bookingId}`, body);
	}

	if (operation === 'cancel') {
		const bookingId = this.getNodeParameter('bookingId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/crm/v1/bookings/${bookingId}`);
	}

	return {};
}
