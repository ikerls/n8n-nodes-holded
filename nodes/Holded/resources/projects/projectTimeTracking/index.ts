import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import {
	holdedApiRequest,
	holdedApiRequestAllItems,
	extractArrayFromResponse,
} from '../../../shared/transport';

export const projectTimeTrackingOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['projectTimeTracking'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new time tracking entry for a project',
				action: 'Create a time tracking entry',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a time tracking entry',
				action: 'Delete a time tracking entry',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a time tracking entry by ID',
				action: 'Get a time tracking entry',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many time tracking entries across',
				action: 'Get many time tracking entries',
			},
			{
				name: 'Get Many by Project',
				value: 'getByProject',
				description: 'Get all time tracking entries for a specific project',
				action: 'Get time tracking entries by project',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a time tracking entry',
				action: 'Update a time tracking entry',
			},
		],
		default: 'getAll',
	},
];

export const projectTimeTrackingFields: INodeProperties[] = [
	// ----------------------------------
	//         projectTimeTracking:create/getByProject
	// ----------------------------------
	{
		displayName: 'Project ID',
		name: 'projectId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['projectTimeTracking'],
				operation: ['create', 'getByProject', 'get', 'update', 'delete'],
			},
		},
		description: 'The ID of the project',
	},

	// ----------------------------------
	//         projectTimeTracking:create
	// ----------------------------------
	{
		displayName: 'Duration',
		name: 'duration',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['projectTimeTracking'],
				operation: ['create'],
			},
		},
		description: 'Duration in seconds',
	},
	{
		displayName: 'Cost per Hour',
		name: 'costHour',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['projectTimeTracking'],
				operation: ['create'],
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['projectTimeTracking'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Description',
				name: 'desc',
				type: 'string',
				default: '',
				description: 'Description of the time tracking entry',
			},
			{
				displayName: 'Task ID',
				name: 'taskId',
				type: 'string',
				default: '',
				description: 'The ID of the associated task',
			},
			{
				displayName: 'User ID',
				name: 'userId',
				type: 'string',
				default: '',
				description: 'The ID of the user',
			},
		],
	},

	// ----------------------------------
	//         projectTimeTracking:get/update/delete
	// ----------------------------------
	{
		displayName: 'Time Tracking ID',
		name: 'timeTrackingId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['projectTimeTracking'],
				operation: ['get', 'update', 'delete'],
			},
		},
		description: 'The ID of the time tracking entry',
	},

	// ----------------------------------
	//         projectTimeTracking:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['projectTimeTracking'],
				operation: ['getAll', 'getByProject'],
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
				api: ['projects'],
				resource: ['projectTimeTracking'],
				operation: ['getAll', 'getByProject'],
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
				api: ['projects'],
				resource: ['projectTimeTracking'],
				operation: ['getAll'],
			},
		},
		options: [
			{
				displayName: 'Archived',
				name: 'archived',
				type: 'boolean',
				default: false,
				description: 'Whether to include archived projects',
			},
			{
				displayName: 'End Date',
				name: 'end',
				type: 'number',
				default: 0,
				description: 'End date as Unix timestamp',
			},
			{
				displayName: 'Start Date',
				name: 'start',
				type: 'number',
				default: 0,
				description: 'Start date as Unix timestamp',
			},
		],
	},

	// ----------------------------------
	//         projectTimeTracking:update
	// ----------------------------------
	{
		displayName: 'Duration',
		name: 'duration',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['projectTimeTracking'],
				operation: ['update'],
			},
		},
		description: 'Duration in seconds',
	},
	{
		displayName: 'Cost per Hour',
		name: 'costHour',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['projectTimeTracking'],
				operation: ['update'],
			},
		},
	},
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['projectTimeTracking'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Description',
				name: 'desc',
				type: 'string',
				default: '',
				description: 'Description of the time tracking entry',
			},
			{
				displayName: 'Task ID',
				name: 'taskId',
				type: 'string',
				default: '',
				description: 'The ID of the associated task',
			},
			{
				displayName: 'User ID',
				name: 'userId',
				type: 'string',
				default: '',
				description: 'The ID of the user',
			},
		],
	},
];

export async function executeProjectTimeTrackingOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const projectId = this.getNodeParameter('projectId', index) as string;
		const duration = this.getNodeParameter('duration', index) as number;
		const costHour = this.getNodeParameter('costHour', index) as number;
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		const body: IDataObject = {
			duration,
			costHour,
		};

		// Add optional fields
		if (additionalFields.desc) {
			body.desc = additionalFields.desc;
		}
		if (additionalFields.userId) {
			body.userId = additionalFields.userId;
		}
		if (additionalFields.taskId) {
			body.taskId = additionalFields.taskId;
		}

		return holdedApiRequest.call(this, 'POST', `/api/projects/v1/projects/${projectId}/times`, body);
	}

	if (operation === 'get') {
		const projectId = this.getNodeParameter('projectId', index) as string;
		const timeTrackingId = this.getNodeParameter('timeTrackingId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/projects/v1/projects/${projectId}/times/${timeTrackingId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;
		const filters = this.getNodeParameter('filters', index) as IDataObject;

		const qs: IDataObject = {};

		// Add filters to query string
		if (filters.start) {
			qs.start = filters.start;
		}
		if (filters.end) {
			qs.end = filters.end;
		}
		if (filters.archived !== undefined) {
			qs.archived = filters.archived;
		}

		if (returnAll) {
			return holdedApiRequestAllItems.call(this, 'GET', '/api/projects/v1/projects/times', {}, qs);
		}

		const limit = this.getNodeParameter('limit', index) as number;
		qs.limit = limit;
		const response = await holdedApiRequest.call(
			this,
			'GET',
			'/api/projects/v1/projects/times',
			{},
			qs,
		);
		const items = extractArrayFromResponse(response as IDataObject);
		return items.slice(0, limit);
	}

	if (operation === 'getByProject') {
		const projectId = this.getNodeParameter('projectId', index) as string;
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;

		if (returnAll) {
			return holdedApiRequestAllItems.call(this, 'GET', `/api/projects/v1/projects/${projectId}/times`);
		}

		const limit = this.getNodeParameter('limit', index) as number;
		const response = await holdedApiRequest.call(
			this,
			'GET',
			`/api/projects/v1/projects/${projectId}/times`,
			{},
			{ limit },
		);
		const items = extractArrayFromResponse(response as IDataObject);
		return items.slice(0, limit);
	}

	if (operation === 'update') {
		const projectId = this.getNodeParameter('projectId', index) as string;
		const timeTrackingId = this.getNodeParameter('timeTrackingId', index) as string;
		const duration = this.getNodeParameter('duration', index) as number;
		const costHour = this.getNodeParameter('costHour', index) as number;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		const body: IDataObject = {
			duration,
			costHour,
		};

		// Add optional fields
		if (updateFields.desc !== undefined && updateFields.desc !== '') {
			body.desc = updateFields.desc;
		}
		if (updateFields.userId !== undefined && updateFields.userId !== '') {
			body.userId = updateFields.userId;
		}
		if (updateFields.taskId !== undefined && updateFields.taskId !== '') {
			body.taskId = updateFields.taskId;
		}

		return holdedApiRequest.call(this, 'PUT', `/api/projects/v1/projects/${projectId}/times/${timeTrackingId}`, body);
	}

	if (operation === 'delete') {
		const projectId = this.getNodeParameter('projectId', index) as string;
		const timeTrackingId = this.getNodeParameter('timeTrackingId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/projects/v1/projects/${projectId}/times/${timeTrackingId}`);
	}

	return {};
}
