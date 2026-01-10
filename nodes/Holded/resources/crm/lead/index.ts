import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import {
	holdedApiRequest,
	holdedApiRequestAllItems,
	extractArrayFromResponse,
} from '../../../shared/transport';

export const leadOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['lead'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new lead',
				action: 'Create a lead',
			},
			{
				name: 'Create Note',
				value: 'createNote',
				description: 'Create a note for a lead',
				action: 'Create a lead note',
			},
			{
				name: 'Create Task',
				value: 'createTask',
				description: 'Create a task for a lead',
				action: 'Create a lead task',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a lead',
				action: 'Delete a lead',
			},
			{
				name: 'Delete Task',
				value: 'deleteTask',
				description: 'Delete a task from a lead',
				action: 'Delete a lead task',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a lead by ID',
				action: 'Get a lead',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many leads',
				action: 'Get many leads',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a lead',
				action: 'Update a lead',
			},
			{
				name: 'Update Creation Date',
				value: 'updateCreationDate',
				description: 'Update a lead creation date',
				action: 'Update lead creation date',
			},
			{
				name: 'Update Note',
				value: 'updateNote',
				description: 'Update a note for a lead',
				action: 'Update a lead note',
			},
			{
				name: 'Update Stage',
				value: 'updateStage',
				description: 'Update a lead stage',
				action: 'Update lead stage',
			},
			{
				name: 'Update Task',
				value: 'updateTask',
				description: 'Update a task for a lead',
				action: 'Update a lead task',
			},
		],
		default: 'getAll',
	},
];

export const leadFields: INodeProperties[] = [
	// ----------------------------------
	//         lead:create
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
				resource: ['lead'],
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
				displayName: 'Due Date',
				name: 'dueDate',
				type: 'number',
				default: 0,
				description: 'Due date as Unix timestamp',
			},
			{
				displayName: 'Funnel ID',
				name: 'funnelId',
				type: 'string',
				default: '',
				description: 'ID of the funnel',
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Name of the lead',
			},
			{
				displayName: 'Potential',
				name: 'potential',
				type: 'number',
				default: 0,
				description: 'Potential value (0-100)',
			},
			{
				displayName: 'Stage ID',
				name: 'stageId',
				type: 'string',
				default: '',
				description: 'Stage ID or exact name. If multiple matches, oldest stage is selected.',
			},
			{
				displayName: 'Value',
				name: 'value',
				type: 'number',
				default: 0,
				description: 'Value of the lead',
			},
		],
	},

	// ----------------------------------
	//         lead:get/delete/update/notes/tasks/dates/stages
	// ----------------------------------
	{
		displayName: 'Lead ID',
		name: 'leadId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['lead'],
				operation: ['get', 'delete', 'update', 'createNote', 'updateNote', 'createTask', 'updateTask', 'deleteTask', 'updateCreationDate', 'updateStage'],
			},
		},
		description: 'The ID of the lead',
	},

	// ----------------------------------
	//         lead:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['lead'],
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
				resource: ['lead'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         lead:update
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
				resource: ['lead'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Custom Fields',
				name: 'customFields',
				type: 'json',
				default: '[]',
				description: 'Custom fields array. Example: [{"field": "name", "value": "value"}].',
			},
			{
				displayName: 'Due Date',
				name: 'dueDate',
				type: 'number',
				default: 0,
				description: 'Due date as Unix timestamp',
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Name of the lead',
			},
			{
				displayName: 'Status',
				name: 'status',
				type: 'number',
				default: 0,
				description: 'Status of the lead',
			},
			{
				displayName: 'Value',
				name: 'value',
				type: 'number',
				default: 0,
				description: 'Value of the lead',
			},
		],
	},

	// ----------------------------------
	//         lead:createNote
	// ----------------------------------
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['lead'],
				operation: ['createNote'],
			},
		},
		description: 'Title of the note',
	},
	{
		displayName: 'Additional Fields',
		name: 'noteAdditionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['lead'],
				operation: ['createNote'],
			},
		},
		options: [
			{
				displayName: 'Description',
				name: 'desc',
				type: 'string',
				default: '',
				description: 'Description of the note',
			},
		],
	},

	// ----------------------------------
	//         lead:updateNote
	// ----------------------------------
	{
		displayName: 'Note ID',
		name: 'noteId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['lead'],
				operation: ['updateNote'],
			},
		},
		description: 'The ID of the note to update',
	},
	{
		displayName: 'Update Fields',
		name: 'noteUpdateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['lead'],
				operation: ['updateNote'],
			},
		},
		options: [
			{
				displayName: 'Description',
				name: 'desc',
				type: 'string',
				default: '',
				description: 'Description of the note',
			},
			{
				displayName: 'Title',
				name: 'title',
				type: 'string',
				default: '',
				description: 'Title of the note',
			},
		],
	},

	// ----------------------------------
	//         lead:createTask
	// ----------------------------------
	{
		displayName: 'Task Name',
		name: 'taskName',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['lead'],
				operation: ['createTask'],
			},
		},
		description: 'Name of the task',
	},

	// ----------------------------------
	//         lead:updateTask/deleteTask
	// ----------------------------------
	{
		displayName: 'Task ID',
		name: 'taskId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['lead'],
				operation: ['updateTask', 'deleteTask'],
			},
		},
		description: 'The ID of the task',
	},
	{
		displayName: 'Update Fields',
		name: 'taskUpdateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['lead'],
				operation: ['updateTask'],
			},
		},
		options: [
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Name of the task',
			},
		],
	},

	// ----------------------------------
	//         lead:updateCreationDate
	// ----------------------------------
	{
		displayName: 'Date',
		name: 'date',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['lead'],
				operation: ['updateCreationDate'],
			},
		},
		description: 'New creation date as Unix timestamp',
	},

	// ----------------------------------
	//         lead:updateStage
	// ----------------------------------
	{
		displayName: 'Stage ID',
		name: 'stageId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['crm'],
				resource: ['lead'],
				operation: ['updateStage'],
			},
		},
		description: 'Stage ID or exact name. If multiple matches, oldest stage is selected.',
	},
];

export async function executeLeadOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		const body: IDataObject = { ...additionalFields };

		return holdedApiRequest.call(this, 'POST', '/api/crm/v1/leads', body);
	}

	if (operation === 'get') {
		const leadId = this.getNodeParameter('leadId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/crm/v1/leads/${leadId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;

		if (returnAll) {
			return holdedApiRequestAllItems.call(this, 'GET', '/api/crm/v1/leads');
		}

		const limit = this.getNodeParameter('limit', index) as number;
		const response = await holdedApiRequest.call(this, 'GET', '/api/crm/v1/leads');
		const items = extractArrayFromResponse(response as IDataObject);
		return items.slice(0, limit);
	}

	if (operation === 'update') {
		const leadId = this.getNodeParameter('leadId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		const body: IDataObject = {};

		// Process simple fields
		const simpleFields = ['name', 'value', 'dueDate', 'status'];
		for (const field of simpleFields) {
			if (updateFields[field] !== undefined && updateFields[field] !== '') {
				body[field] = updateFields[field];
			}
		}

		// Process customFields
		if (updateFields.customFields !== undefined && updateFields.customFields !== '[]') {
			let customFields = updateFields.customFields;
			if (typeof customFields === 'string') {
				try {
					customFields = JSON.parse(customFields);
				} catch {
					// If parsing fails, ignore
				}
			}
			if (Array.isArray(customFields) && customFields.length > 0) {
				body.customFields = customFields;
			}
		}

		return holdedApiRequest.call(this, 'PUT', `/api/crm/v1/leads/${leadId}`, body);
	}

	if (operation === 'delete') {
		const leadId = this.getNodeParameter('leadId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/crm/v1/leads/${leadId}`);
	}

	if (operation === 'createNote') {
		const leadId = this.getNodeParameter('leadId', index) as string;
		const title = this.getNodeParameter('title', index) as string;
		const noteAdditionalFields = this.getNodeParameter('noteAdditionalFields', index) as IDataObject;

		const body: IDataObject = {
			title,
			...noteAdditionalFields,
		};

		return holdedApiRequest.call(this, 'POST', `/api/crm/v1/leads/${leadId}/notes`, body);
	}

	if (operation === 'updateNote') {
		const leadId = this.getNodeParameter('leadId', index) as string;
		const noteId = this.getNodeParameter('noteId', index) as string;
		const noteUpdateFields = this.getNodeParameter('noteUpdateFields', index) as IDataObject;

		const body: IDataObject = {
			noteId,
			...noteUpdateFields,
		};

		return holdedApiRequest.call(this, 'PUT', `/api/crm/v1/leads/${leadId}/notes`, body);
	}

	if (operation === 'createTask') {
		const leadId = this.getNodeParameter('leadId', index) as string;
		const name = this.getNodeParameter('taskName', index) as string;

		const body: IDataObject = { name };

		return holdedApiRequest.call(this, 'POST', `/api/crm/v1/leads/${leadId}/tasks`, body);
	}

	if (operation === 'updateTask') {
		const leadId = this.getNodeParameter('leadId', index) as string;
		const taskId = this.getNodeParameter('taskId', index) as string;
		const taskUpdateFields = this.getNodeParameter('taskUpdateFields', index) as IDataObject;

		const body: IDataObject = {
			taskId,
			...taskUpdateFields,
		};

		return holdedApiRequest.call(this, 'PUT', `/api/crm/v1/leads/${leadId}/tasks`, body);
	}

	if (operation === 'deleteTask') {
		const leadId = this.getNodeParameter('leadId', index) as string;
		const taskId = this.getNodeParameter('taskId', index) as string;

		const body: IDataObject = { taskId };

		return holdedApiRequest.call(this, 'DELETE', `/api/crm/v1/leads/${leadId}/tasks`, body);
	}

	if (operation === 'updateCreationDate') {
		const leadId = this.getNodeParameter('leadId', index) as string;
		const date = this.getNodeParameter('date', index) as number;

		const body: IDataObject = { date };

		return holdedApiRequest.call(this, 'PUT', `/api/crm/v1/leads/${leadId}/dates`, body);
	}

	if (operation === 'updateStage') {
		const leadId = this.getNodeParameter('leadId', index) as string;
		const stageId = this.getNodeParameter('stageId', index) as string;

		const body: IDataObject = { stageId };

		return holdedApiRequest.call(this, 'PUT', `/api/crm/v1/leads/${leadId}/stages`, body);
	}

	return {};
}
