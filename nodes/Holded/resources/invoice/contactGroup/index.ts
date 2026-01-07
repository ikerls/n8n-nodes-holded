import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { holdedApiRequest } from '../../../shared/transport';

export const contactGroupOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['contactGroup'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new contact group',
				action: 'Create a contact group',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a contact group',
				action: 'Delete a contact group',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a contact group by ID',
				action: 'Get a contact group',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many contact groups',
				action: 'Get many contact groups',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a contact group',
				action: 'Update a contact group',
			},
		],
		default: 'getAll',
	},
];

export const contactGroupFields: INodeProperties[] = [
	// ----------------------------------
	//         contactGroup:create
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
				resource: ['contactGroup'],
				operation: ['create'],
			},
		},
		description: 'Name of the contact group',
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
				resource: ['contactGroup'],
				operation: ['create'],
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
		],
	},

	// ----------------------------------
	//         contactGroup:get/delete/update
	// ----------------------------------
	{
		displayName: 'Group ID',
		name: 'groupId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['contactGroup'],
				operation: ['get', 'delete', 'update'],
			},
		},
		description: 'The ID of the contact group',
	},

	// ----------------------------------
	//         contactGroup:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['contactGroup'],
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
				resource: ['contactGroup'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         contactGroup:update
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
				resource: ['contactGroup'],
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

export async function executeContactGroupOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const name = this.getNodeParameter('name', index) as string;
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		const body: IDataObject = { name, ...additionalFields };

		return holdedApiRequest.call(this, 'POST', '/api/invoicing/v1/contacts/groups', body);
	}

	if (operation === 'get') {
		const groupId = this.getNodeParameter('groupId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/contacts/groups/${groupId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;
		const response = await holdedApiRequest.call(this, 'GET', '/api/invoicing/v1/contacts/groups');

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
		const groupId = this.getNodeParameter('groupId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		return holdedApiRequest.call(this, 'PUT', `/api/invoicing/v1/contacts/groups/${groupId}`, updateFields);
	}

	if (operation === 'delete') {
		const groupId = this.getNodeParameter('groupId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/invoicing/v1/contacts/groups/${groupId}`);
	}

	return {};
}
