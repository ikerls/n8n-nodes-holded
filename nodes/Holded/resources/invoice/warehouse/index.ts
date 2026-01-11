import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { holdedApiRequest } from '../../../shared/transport';

export const warehouseOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['warehouse'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new warehouse',
				action: 'Create a warehouse',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a warehouse',
				action: 'Delete a warehouse',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a warehouse by ID',
				action: 'Get a warehouse',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many warehouses',
				action: 'Get many warehouses',
			},
			{
				name: 'Get Stock',
				value: 'getStock',
				description: 'Get stock for a warehouse',
				action: 'Get warehouse stock',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a warehouse',
				action: 'Update a warehouse',
			},
		],
		default: 'getAll',
	},
];

export const warehouseFields: INodeProperties[] = [
	// ----------------------------------
	//         warehouse:create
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
				resource: ['warehouse'],
				operation: ['create'],
			},
		},
		description: 'Name of the warehouse',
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
				resource: ['warehouse'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Address',
				name: 'address',
				type: 'fixedCollection',
				default: {},
				options: [
					{
						displayName: 'Address Fields',
						name: 'addressFields',
						values: [
							{
								displayName: 'Address',
								name: 'address',
								type: 'string',
								default: '',
							},
							{
								displayName: 'City',
								name: 'city',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Country',
								name: 'country',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Country Code',
								name: 'countryCode',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Postal Code',
								name: 'postalCode',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Province',
								name: 'province',
								type: 'string',
								default: '',
							},
						],
					},
				],
			},
			{
				displayName: 'Default',
				name: 'default',
				type: 'boolean',
				default: false,
				description: 'Whether this is the default warehouse',
			},
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				placeholder: 'name@email.com',
				default: '',
			},
			{
				displayName: 'Mobile',
				name: 'mobile',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Phone',
				name: 'phone',
				type: 'string',
				default: '',
			},
		],
	},

	// ----------------------------------
	//         warehouse:get/delete/update/getStock
	// ----------------------------------
	{
		displayName: 'Warehouse ID',
		name: 'warehouseId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['warehouse'],
				operation: ['get', 'delete', 'update', 'getStock'],
			},
		},
		description: 'The ID of the warehouse',
	},

	// ----------------------------------
	//         warehouse:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['warehouse'],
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
				resource: ['warehouse'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         warehouse:update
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
				resource: ['warehouse'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Address',
				name: 'address',
				type: 'fixedCollection',
				default: {},
				options: [
					{
						displayName: 'Address Fields',
						name: 'addressFields',
						values: [
							{
								displayName: 'Address',
								name: 'address',
								type: 'string',
								default: '',
							},
							{
								displayName: 'City',
								name: 'city',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Country',
								name: 'country',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Country Code',
								name: 'countryCode',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Postal Code',
								name: 'postalCode',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Province',
								name: 'province',
								type: 'string',
								default: '',
							},
						],
					},
				],
			},
			{
				displayName: 'Default',
				name: 'default',
				type: 'boolean',
				default: false,
			},
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				placeholder: 'name@email.com',
				default: '',
			},
			{
				displayName: 'Mobile',
				name: 'mobile',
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
				displayName: 'Phone',
				name: 'phone',
				type: 'string',
				default: '',
			},
		],
	},
];

export async function executeWarehouseOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const name = this.getNodeParameter('name', index) as string;
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		const body: IDataObject = { name };

		const simpleFields = ['email', 'phone', 'mobile', 'default'];
		for (const field of simpleFields) {
			if (additionalFields[field] !== undefined && additionalFields[field] !== '') {
				body[field] = additionalFields[field];
			}
		}

		if (additionalFields.address) {
			const addressData = additionalFields.address as IDataObject;
			if (addressData.addressFields) {
				body.address = addressData.addressFields;
			}
		}

		return holdedApiRequest.call(this, 'POST', '/api/invoicing/v1/warehouses', body);
	}

	if (operation === 'get') {
		const warehouseId = this.getNodeParameter('warehouseId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/warehouses/${warehouseId}`);
	}

	if (operation === 'getStock') {
		const warehouseId = this.getNodeParameter('warehouseId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/warehouses/${warehouseId}/stock`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;
		const response = await holdedApiRequest.call(this, 'GET', '/api/invoicing/v1/warehouses');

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
		const warehouseId = this.getNodeParameter('warehouseId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		const body: IDataObject = {};

		const simpleFields = ['name', 'email', 'phone', 'mobile', 'default'];
		for (const field of simpleFields) {
			if (updateFields[field] !== undefined && updateFields[field] !== '') {
				body[field] = updateFields[field];
			}
		}

		if (updateFields.address) {
			const addressData = updateFields.address as IDataObject;
			if (addressData.addressFields) {
				body.address = addressData.addressFields;
			}
		}

		return holdedApiRequest.call(this, 'PUT', `/api/invoicing/v1/warehouses/${warehouseId}`, body);
	}

	if (operation === 'delete') {
		const warehouseId = this.getNodeParameter('warehouseId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/invoicing/v1/warehouses/${warehouseId}`);
	}

	return {};
}
