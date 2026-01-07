import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { holdedApiRequest } from '../../../shared/transport';

export const numberingSeriesOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['numberingSeries'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new numbering series',
				action: 'Create a numbering series',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a numbering series',
				action: 'Delete a numbering series',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get numbering series by type',
				action: 'Get many numbering series',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a numbering series',
				action: 'Update a numbering series',
			},
		],
		default: 'getAll',
	},
];

export const numberingSeriesFields: INodeProperties[] = [
	// ----------------------------------
	//         numberingSeries:type (common)
	// ----------------------------------
	{
		displayName: 'Series Type',
		name: 'seriesType',
		type: 'options',
		required: true,
		options: [
			{ name: 'Credit Note', value: 'creditnote' },
			{ name: 'Estimate', value: 'estimate' },
			{ name: 'Invoice', value: 'invoice' },
			{ name: 'Proform', value: 'proform' },
			{ name: 'Purchase', value: 'purchase' },
			{ name: 'Purchase Order', value: 'purchaseorder' },
			{ name: 'Purchase Refund', value: 'purchaserefund' },
			{ name: 'Sales Order', value: 'salesorder' },
			{ name: 'Sales Receipt', value: 'salesreceipt' },
			{ name: 'Waybill', value: 'waybill' },
		],
		default: 'invoice',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['numberingSeries'],
				operation: ['create', 'getAll', 'update', 'delete'],
			},
		},
		description: 'Type of document for the numbering series',
	},

	// ----------------------------------
	//         numberingSeries:create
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
				resource: ['numberingSeries'],
				operation: ['create'],
			},
		},
		description: 'Name of the numbering series',
	},
	{
		displayName: 'Format',
		name: 'format',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['numberingSeries'],
				operation: ['create'],
			},
		},
		description: 'Format of the numbering series (e.g., F17%%%%, SO[YY]%%%)',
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
				resource: ['numberingSeries'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Last',
				name: 'last',
				type: 'number',
				default: 0,
				description: 'Last number used in the series',
			},
		],
	},

	// ----------------------------------
	//         numberingSeries:update/delete
	// ----------------------------------
	{
		displayName: 'Numbering Series ID',
		name: 'numberingSeriesId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['numberingSeries'],
				operation: ['update', 'delete'],
			},
		},
		description: 'The ID of the numbering series',
	},

	// ----------------------------------
	//         numberingSeries:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['numberingSeries'],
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
				resource: ['numberingSeries'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         numberingSeries:update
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
				resource: ['numberingSeries'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Format',
				name: 'format',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Last',
				name: 'last',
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

export async function executeNumberingSeriesOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;
	const seriesType = this.getNodeParameter('seriesType', index) as string;

	if (operation === 'create') {
		const name = this.getNodeParameter('name', index) as string;
		const format = this.getNodeParameter('format', index) as string;
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		const body: IDataObject = {
			name,
			format,
			type: seriesType,
			...additionalFields,
		};

		return holdedApiRequest.call(this, 'POST', `/api/invoicing/v1/numberingseries/${seriesType}`, body);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;
		const response = await holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/numberingseries/${seriesType}`);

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
		const numberingSeriesId = this.getNodeParameter('numberingSeriesId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		return holdedApiRequest.call(
			this,
			'PUT',
			`/api/invoicing/v1/numberingseries/${seriesType}/${numberingSeriesId}`,
			updateFields,
		);
	}

	if (operation === 'delete') {
		const numberingSeriesId = this.getNodeParameter('numberingSeriesId', index) as string;
		return holdedApiRequest.call(
			this,
			'DELETE',
			`/api/invoicing/v1/numberingseries/${seriesType}/${numberingSeriesId}`,
		);
	}

	return {};
}
