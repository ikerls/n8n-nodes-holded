import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import {
	holdedApiRequest,
	holdedApiRequestAllItems,
	extractArrayFromResponse,
} from '../../../shared/transport';

export const projectOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['project'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new project',
				action: 'Create a project',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a project',
				action: 'Delete a project',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a project by ID',
				action: 'Get a project',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many projects',
				action: 'Get many projects',
			},
			{
				name: 'Get Summary',
				value: 'getSummary',
				description: 'Get a project summary',
				action: 'Get a project summary',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a project',
				action: 'Update a project',
			},
		],
		default: 'getAll',
	},
];

export const projectFields: INodeProperties[] = [
	// ----------------------------------
	//         project:create
	// ----------------------------------
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['project'],
				operation: ['create'],
			},
		},
		description: 'Name of the project',
	},

	// ----------------------------------
	//         project:get/delete/update/getSummary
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
				resource: ['project'],
				operation: ['get', 'delete', 'update', 'getSummary'],
			},
		},
		description: 'The ID of the project',
	},

	// ----------------------------------
	//         project:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['project'],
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
				api: ['projects'],
				resource: ['project'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         project:update
	// ----------------------------------
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['project'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Billable',
				name: 'billable',
				type: 'number',
				default: 0,
				description: 'Whether the project is billable (0 or 1)',
			},
			{
				displayName: 'Contact Name',
				name: 'contactName',
				type: 'string',
				default: '',
				description: 'Name of the contact associated with the project',
			},
			{
				displayName: 'Date',
				name: 'date',
				type: 'number',
				default: 0,
				description: 'Project start date as Unix timestamp',
			},
			{
				displayName: 'Description',
				name: 'desc',
				type: 'string',
				default: '',
				description: 'Description of the project',
			},
			{
				displayName: 'Due Date',
				name: 'dueDate',
				type: 'number',
				default: 0,
				description: 'Project due date as Unix timestamp',
			},
			{
				displayName: 'Labels',
				name: 'labels',
				type: 'json',
				default: '[]',
				description: 'Array of label objects. Example: [{"ID": "labelId", "name": "Label", "color": "#10cf91"}].',
			},
			{
				displayName: 'Lists',
				name: 'lists',
				type: 'json',
				default: '[]',
				description: 'Array of list objects. Example: [{"ID": "listId", "key": "pending", "name": "Pending", "desc": ""}].',
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Name of the project',
			},
			{
				displayName: 'Price',
				name: 'price',
				type: 'number',
				default: 0,
				description: 'Price of the project',
			},
			{
				displayName: 'Status',
				name: 'status',
				type: 'number',
				default: 0,
				description: 'Status of the project (integer)',
			},
			{
				displayName: 'Tags',
				name: 'tags',
				type: 'json',
				default: '[]',
				description: 'Array of tags. Example: ["tag1", "tag2"].',
			},
		],
	},
];

export async function executeProjectOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const name = this.getNodeParameter('name', index) as string;

		const body: IDataObject = {
			name,
		};

		return holdedApiRequest.call(this, 'POST', '/api/projects/v1/projects', body);
	}

	if (operation === 'get') {
		const projectId = this.getNodeParameter('projectId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/projects/v1/projects/${projectId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;

		if (returnAll) {
			return holdedApiRequestAllItems.call(this, 'GET', '/api/projects/v1/projects');
		}

		const limit = this.getNodeParameter('limit', index) as number;
		const response = await holdedApiRequest.call(
			this,
			'GET',
			'/api/projects/v1/projects',
			{},
			{ limit },
		);
		const items = extractArrayFromResponse(response as IDataObject);
		return items.slice(0, limit);
	}

	if (operation === 'getSummary') {
		const projectId = this.getNodeParameter('projectId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/projects/v1/projects/${projectId}/summary`);
	}

	if (operation === 'update') {
		const projectId = this.getNodeParameter('projectId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		const body: IDataObject = {};

		// Process simple fields
		const simpleFields = [
			'billable',
			'contactName',
			'date',
			'desc',
			'dueDate',
			'name',
			'price',
			'status',
		];

		for (const field of simpleFields) {
			if (updateFields[field] !== undefined && updateFields[field] !== '') {
				body[field] = updateFields[field];
			}
		}

		// Process JSON array fields
		const jsonArrayFields = ['labels', 'lists', 'tags'];

		for (const field of jsonArrayFields) {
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

		return holdedApiRequest.call(this, 'PUT', `/api/projects/v1/projects/${projectId}`, body);
	}

	if (operation === 'delete') {
		const projectId = this.getNodeParameter('projectId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/projects/v1/projects/${projectId}`);
	}

	return {};
}
