import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import {
	holdedApiRequest,
	holdedApiRequestAllItems,
	extractArrayFromResponse,
} from '../../../shared/transport';

export const taskOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['task'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new task',
				action: 'Create a task',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a task',
				action: 'Delete a task',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a task by ID',
				action: 'Get a task',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many tasks',
				action: 'Get many tasks',
			},
		],
		default: 'getAll',
	},
];

export const taskFields: INodeProperties[] = [
	// ----------------------------------
	//         task:create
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
				resource: ['task'],
				operation: ['create'],
			},
		},
		description: 'The ID of the project to create the task in',
	},
	{
		displayName: 'List ID',
		name: 'listId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['task'],
				operation: ['create'],
			},
		},
		description: 'The ID of the list to create the task in',
	},
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['task'],
				operation: ['create'],
			},
		},
		description: 'Name of the task',
	},

	// ----------------------------------
	//         task:get/delete
	// ----------------------------------
	{
		displayName: 'Task ID',
		name: 'taskId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['task'],
				operation: ['get', 'delete'],
			},
		},
		description: 'The ID of the task',
	},

	// ----------------------------------
	//         task:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['projects'],
				resource: ['task'],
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
				resource: ['task'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},
];

export async function executeTaskOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const projectId = this.getNodeParameter('projectId', index) as string;
		const listId = this.getNodeParameter('listId', index) as string;
		const name = this.getNodeParameter('name', index) as string;

		const body: IDataObject = {
			projectId,
			listId,
			name,
		};

		return holdedApiRequest.call(this, 'POST', '/api/projects/v1/tasks', body);
	}

	if (operation === 'get') {
		const taskId = this.getNodeParameter('taskId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/projects/v1/tasks/${taskId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;

		if (returnAll) {
			return holdedApiRequestAllItems.call(this, 'GET', '/api/projects/v1/tasks');
		}

		const limit = this.getNodeParameter('limit', index) as number;
		const response = await holdedApiRequest.call(
			this,
			'GET',
			'/api/projects/v1/tasks',
			{},
			{ limit },
		);
		const items = extractArrayFromResponse(response as IDataObject);
		return items.slice(0, limit);
	}

	if (operation === 'delete') {
		const taskId = this.getNodeParameter('taskId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/projects/v1/tasks/${taskId}`);
	}

	return {};
}
