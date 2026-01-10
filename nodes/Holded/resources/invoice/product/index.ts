import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { holdedApiRequest } from '../../../shared/transport';

export const productOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['product'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new product',
				action: 'Create a product',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a product',
				action: 'Delete a product',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a product by ID',
				action: 'Get a product',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many products',
				action: 'Get many products',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a product',
				action: 'Update a product',
			},
			{
				name: 'Update Stock',
				value: 'updateStock',
				description: 'Update product stock',
				action: 'Update product stock',
			},
		],
		default: 'getAll',
	},
];

export const productFields: INodeProperties[] = [
	// ----------------------------------
	//         product:create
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
				resource: ['product'],
				operation: ['create'],
			},
		},
		description: 'Name of the product',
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
				resource: ['product'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Barcode',
				name: 'barcode',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Calculate Cost',
				name: 'calculatecost',
				type: 'number',
				default: 0,
			},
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
				displayName: 'Kind',
				name: 'kind',
				type: 'options',
				options: [
					{ name: 'Simple', value: 'simple' },
					{ name: 'Variant', value: 'variant' },
				],
				default: 'simple',
			},
			{
				displayName: 'Price',
				name: 'price',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Purchase Price',
				name: 'purchasePrice',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'SKU',
				name: 'sku',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Stock',
				name: 'stock',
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
			{
				displayName: 'Weight',
				name: 'weight',
				type: 'number',
				default: 0,
			},
		],
	},

	// ----------------------------------
	//         product:get/delete/update
	// ----------------------------------
	{
		displayName: 'Product ID',
		name: 'productId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['product'],
				operation: ['get', 'delete', 'update', 'updateStock'],
			},
		},
		description: 'The ID of the product',
	},

	// ----------------------------------
	//         product:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['product'],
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
				resource: ['product'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         product:update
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
				resource: ['product'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Barcode',
				name: 'barcode',
				type: 'string',
				default: '',
			},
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
				displayName: 'Kind',
				name: 'kind',
				type: 'options',
				options: [
					{ name: 'Simple', value: 'simple' },
					{ name: 'Variant', value: 'variant' },
				],
				default: 'simple',
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Purchase Price',
				name: 'purchasePrice',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'SKU',
				name: 'sku',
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
				displayName: 'Tax',
				name: 'tax',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Weight',
				name: 'weight',
				type: 'number',
				default: 0,
			},
		],
	},

	// ----------------------------------
	//         product:updateStock
	// ----------------------------------
	{
		displayName: 'Stock Data',
		name: 'stockData',
		type: 'json',
		required: true,
		default: '{}',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['product'],
				operation: ['updateStock'],
			},
		},
		description: 'Stock data as JSON. Format: {"warehouseId": {"productId": stockAmount}}.',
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

export async function executeProductOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const name = this.getNodeParameter('name', index) as string;
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		const body: IDataObject = { name };

		const simpleFields = [
			'kind', 'desc', 'price', 'tax', 'cost', 'calculatecost',
			'purchasePrice', 'barcode', 'sku', 'weight', 'stock',
		];

		for (const field of simpleFields) {
			if (additionalFields[field] !== undefined && additionalFields[field] !== '') {
				body[field] = additionalFields[field];
			}
		}

		if (additionalFields.tags) {
			body.tags = parseJsonField(additionalFields.tags);
		}

		return holdedApiRequest.call(this, 'POST', '/api/invoicing/v1/products', body);
	}

	if (operation === 'get') {
		const productId = this.getNodeParameter('productId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/products/${productId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;
		const response = await holdedApiRequest.call(this, 'GET', '/api/invoicing/v1/products');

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
		const productId = this.getNodeParameter('productId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		return holdedApiRequest.call(this, 'PUT', `/api/invoicing/v1/products/${productId}`, updateFields);
	}

	if (operation === 'updateStock') {
		const productId = this.getNodeParameter('productId', index) as string;
		const stockData = this.getNodeParameter('stockData', index) as string;

		const body: IDataObject = {
			stock: parseJsonField(stockData),
		};

		return holdedApiRequest.call(this, 'PUT', `/api/invoicing/v1/products/${productId}/stock`, body);
	}

	if (operation === 'delete') {
		const productId = this.getNodeParameter('productId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/invoicing/v1/products/${productId}`);
	}

	return {};
}
