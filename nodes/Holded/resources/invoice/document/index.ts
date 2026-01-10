import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { holdedApiRequest } from '../../../shared/transport';

export const documentOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['document'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new document',
				action: 'Create a document',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a document',
				action: 'Delete a document',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a document by ID',
				action: 'Get a document',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many documents',
				action: 'Get many documents',
			},
			{
				name: 'Get PDF',
				value: 'getPdf',
				description: 'Get document PDF',
				action: 'Get document PDF',
			},
			{
				name: 'Get Shipped Items',
				value: 'getShippedItems',
				description: 'Get shipped items for sales/purchase order',
				action: 'Get shipped items',
			},
			{
				name: 'Pay',
				value: 'pay',
				description: 'Pay a document',
				action: 'Pay a document',
			},
			{
				name: 'Send',
				value: 'send',
				description: 'Send a document by email',
				action: 'Send a document',
			},
			{
				name: 'Ship All Items',
				value: 'shipAll',
				description: 'Ship all items of a sales order',
				action: 'Ship all items',
			},
			{
				name: 'Ship Items by Line',
				value: 'shipByLines',
				description: 'Ship specific items of a sales order',
				action: 'Ship items by line',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a document',
				action: 'Update a document',
			},
			{
				name: 'Update Pipeline',
				value: 'updatePipeline',
				description: 'Update document pipeline',
				action: 'Update document pipeline',
			},
			{
				name: 'Update Tracking',
				value: 'updateTracking',
				description: 'Update tracking info for a document',
				action: 'Update tracking info',
			},
		],
		default: 'getAll',
	},
];

export const documentFields: INodeProperties[] = [
	// ----------------------------------
	//         document:docType (common)
	// ----------------------------------
	{
		displayName: 'Document Type',
		name: 'docType',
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
				resource: ['document'],
				operation: ['create', 'get', 'getAll', 'update', 'delete', 'pay', 'send', 'getPdf', 'getShippedItems', 'updateTracking', 'updatePipeline'],
			},
		},
		description: 'Type of document',
	},

	// ----------------------------------
	//         document:documentId (common)
	// ----------------------------------
	{
		displayName: 'Document ID',
		name: 'documentId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['document'],
				operation: ['get', 'update', 'delete', 'pay', 'send', 'getPdf', 'getShippedItems', 'shipAll', 'shipByLines', 'updateTracking', 'updatePipeline'],
			},
		},
		description: 'The ID of the document',
	},

	// ----------------------------------
	//         document:create
	// ----------------------------------
	{
		displayName: 'Date',
		name: 'date',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['document'],
				operation: ['create'],
			},
		},
		description: 'Document date (Unix timestamp)',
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
				resource: ['document'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Apply Contact Defaults',
				name: 'applyContactDefaults',
				type: 'boolean',
				default: true,
				description: 'Whether to apply contact defaults',
			},
			{
				displayName: 'Approve Document',
				name: 'approveDoc',
				type: 'boolean',
				default: false,
				description: 'Whether to approve the document',
			},
			{
				displayName: 'Contact Address',
				name: 'contactAddress',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Contact City',
				name: 'contactCity',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Contact Code (NIF/CIF/VAT)',
				name: 'contactCode',
				type: 'string',
				default: '',
				description: 'Contact tax ID - required if contactId is empty and choosing existing contact',
			},
			{
				displayName: 'Contact Country Code',
				name: 'contactCountryCode',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Contact Email',
				name: 'contactEmail',
				type: 'string',
				placeholder: 'name@email.com',
				default: '',
			},
			{
				displayName: 'Contact ID',
				name: 'contactId',
				type: 'string',
				default: '',
				description: 'Contact ID - required if contactCode is empty',
			},
			{
				displayName: 'Contact Name',
				name: 'contactName',
				type: 'string',
				default: '',
				description: 'Required if both contactCode and contactId are empty (creates new contact)',
			},
			{
				displayName: 'Contact Postal Code',
				name: 'contactCp',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Contact Province',
				name: 'contactProvince',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Currency',
				name: 'currency',
				type: 'string',
				default: '',
				description: 'Currency code (e.g., eur, usd)',
			},
			{
				displayName: 'Currency Change',
				name: 'currencyChange',
				type: 'number',
				default: 1,
			},
			{
				displayName: 'Custom Fields',
				name: 'customFields',
				type: 'json',
				default: '[]',
				description: 'Array of custom fields. Example: [{"field": "FieldName", "value": "FieldValue"}].',
			},
			{
				displayName: 'Description',
				name: 'desc',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Design ID',
				name: 'designId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Due Date',
				name: 'dueDate',
				type: 'number',
				default: 0,
				description: 'Due date (Unix timestamp)',
			},
			{
				displayName: 'Invoice Number',
				name: 'invoiceNum',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Items',
				name: 'items',
				type: 'json',
				default: '[]',
				description: 'Array of items. Example: [{"name": "Item", "units": 1, "subtotal": 100, "tax": 21}].',
			},
			{
				displayName: 'Language',
				name: 'language',
				type: 'options',
				options: [
					{ name: 'Catalan', value: 'ca' },
					{ name: 'English', value: 'en' },
					{ name: 'Euskera', value: 'eu' },
					{ name: 'French', value: 'fr' },
					{ name: 'German', value: 'de' },
					{ name: 'Italian', value: 'it' },
					{ name: 'Spanish', value: 'es' },
				],
				default: 'en',
			},
			{
				displayName: 'Notes',
				name: 'notes',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Numbering Series ID',
				name: 'numSerieId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Payment Method ID',
				name: 'paymentMethodId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Sales Channel ID',
				name: 'salesChannelId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Shipping Address',
				name: 'shippingAddress',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Shipping City',
				name: 'shippingCity',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Shipping Country',
				name: 'shippingCountry',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Shipping Postal Code',
				name: 'shippingPostalCode',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Shipping Province',
				name: 'shippingProvince',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Tags',
				name: 'tags',
				type: 'json',
				default: '[]',
				description: 'Array of tags',
			},
			{
				displayName: 'Warehouse ID',
				name: 'warehouseId',
				type: 'string',
				default: '',
				description: 'Warehouse ID for salesorder, purchaseorder or waybill',
			},
		],
	},

	// ----------------------------------
	//         document:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['document'],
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
				resource: ['document'],
				operation: ['getAll'],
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
				api: ['invoice'],
				resource: ['document'],
				operation: ['getAll'],
			},
		},
		options: [
			{
				displayName: 'Billed Status',
				name: 'billed',
				type: 'options',
				options: [
					{ name: 'Not Billed', value: '0' },
					{ name: 'Billed', value: '1' },
				],
				default: '0',
				description: 'Filter by billed status',
			},
			{
				displayName: 'Contact ID',
				name: 'contactid',
				type: 'string',
				default: '',
				description: 'Filter by contact ID',
			},
			{
				displayName: 'End Timestamp',
				name: 'endtmp',
				type: 'number',
				default: 0,
				description: 'Ending timestamp filter',
			},
			{
				displayName: 'Paid Status',
				name: 'paid',
				type: 'options',
				options: [
					{ name: 'Not Paid', value: '0' },
					{ name: 'Paid', value: '1' },
					{ name: 'Partially Paid', value: '2' },
				],
				default: '0',
				description: 'Filter by paid status',
			},
			{
				displayName: 'Sort',
				name: 'sort',
				type: 'options',
				options: [
					{ name: 'Created Ascending', value: 'created-asc' },
					{ name: 'Created Descending', value: 'created-desc' },
				],
				default: 'created-asc',
				description: 'Sort documents',
			},
			{
				displayName: 'Start Timestamp',
				name: 'starttmp',
				type: 'number',
				default: 0,
				description: 'Starting timestamp filter',
			},
		],
	},

	// ----------------------------------
	//         document:update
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
				resource: ['document'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Custom Fields',
				name: 'customFields',
				type: 'json',
				default: '[]',
				description: 'Array of custom fields',
			},
			{
				displayName: 'Date',
				name: 'date',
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
				displayName: 'Expenses Account ID',
				name: 'expAccountId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Items',
				name: 'items',
				type: 'json',
				default: '[]',
				description: 'Array of items to update',
			},
			{
				displayName: 'Language',
				name: 'language',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Notes',
				name: 'notes',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Payment Method',
				name: 'paymentMethod',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Sales Channel ID',
				name: 'salesChannelId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Warehouse ID',
				name: 'warehouseId',
				type: 'string',
				default: '',
			},
		],
	},

	// ----------------------------------
	//         document:pay
	// ----------------------------------
	{
		displayName: 'Amount',
		name: 'amount',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['document'],
				operation: ['pay'],
			},
		},
		description: 'Payment amount',
	},
	{
		displayName: 'Payment Date',
		name: 'paymentDate',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['document'],
				operation: ['pay'],
			},
		},
		description: 'Payment date (Unix timestamp)',
	},
	{
		displayName: 'Pay Additional Fields',
		name: 'payAdditionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['document'],
				operation: ['pay'],
			},
		},
		options: [
			{
				displayName: 'Description',
				name: 'desc',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Treasury ID',
				name: 'treasury',
				type: 'string',
				default: '',
				description: 'Treasury account ID',
			},
		],
	},

	// ----------------------------------
	//         document:send
	// ----------------------------------
	{
		displayName: 'Emails',
		name: 'emails',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['document'],
				operation: ['send'],
			},
		},
		description: 'Comma-separated list of email addresses',
	},
	{
		displayName: 'Send Additional Fields',
		name: 'sendAdditionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['document'],
				operation: ['send'],
			},
		},
		options: [
			{
				displayName: 'Document IDs',
				name: 'docIds',
				type: 'string',
				default: '',
				description: 'Additional document IDs to attach',
			},
			{
				displayName: 'Mail Template ID',
				name: 'mailTemplateId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Message',
				name: 'message',
				type: 'string',
				default: '',
				description: 'Email message (minimum 20 characters)',
			},
			{
				displayName: 'Subject',
				name: 'subject',
				type: 'string',
				default: '',
				description: 'Email subject (minimum 10 characters)',
			},
		],
	},

	// ----------------------------------
	//         document:shipByLines
	// ----------------------------------
	{
		displayName: 'Lines',
		name: 'lines',
		type: 'json',
		required: true,
		default: '[]',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['document'],
				operation: ['shipByLines'],
			},
		},
		description: 'Array of lines to ship. Example: [{"itemLinePosition": 0, "units": 5}]. Position starts at 0.',
	},

	// ----------------------------------
	//         document:updateTracking
	// ----------------------------------
	{
		displayName: 'Tracking Fields',
		name: 'trackingFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['document'],
				operation: ['updateTracking'],
			},
		},
		options: [
			{
				displayName: 'Delivery Date',
				name: 'deliveryDate',
				type: 'string',
				default: '',
				description: 'Format: DD/MM/YYYY',
			},
			{
				displayName: 'Key',
				name: 'key',
				type: 'options',
				options: [
					{ name: 'ASM', value: 'asm' },
					{ name: 'Bluedart', value: 'bluedart' },
					{ name: 'Correos', value: 'correos' },
					{ name: 'Correos Express', value: 'correosexpress' },
					{ name: 'DB Schenker', value: 'dbschenker' },
					{ name: 'FedEx', value: 'fedex' },
					{ name: 'MRW', value: 'mrw' },
					{ name: 'Nacex', value: 'nacex' },
					{ name: 'Other', value: 'other' },
					{ name: 'Palletways', value: 'palletways' },
					{ name: 'Royal Mail', value: 'royalmail' },
					{ name: 'SEUR', value: 'seur' },
					{ name: 'TNT', value: 'tnt' },
					{ name: 'Tourline', value: 'tourline' },
					{ name: 'UPS', value: 'ups' },
					{ name: 'US Postal Service', value: 'uspostalservice' },
				],
				default: 'other',
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Carrier name (use for custom carriers)',
			},
			{
				displayName: 'Notes',
				name: 'notes',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Pick Up Date',
				name: 'pickUpDate',
				type: 'string',
				default: '',
				description: 'Format: DD/MM/YYYY',
			},
			{
				displayName: 'Tracking Numbers',
				name: 'num',
				type: 'string',
				default: '',
				description: 'Tracking numbers (can be separated by comma or hyphen)',
			},
		],
	},

	// ----------------------------------
	//         document:updatePipeline
	// ----------------------------------
	{
		displayName: 'Pipeline',
		name: 'pipeline',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['document'],
				operation: ['updatePipeline'],
			},
		},
		description: 'Pipeline value to set',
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

export async function executeDocumentOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const docType = this.getNodeParameter('docType', index) as string;
		const date = this.getNodeParameter('date', index) as number;
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		const body: IDataObject = { date };

		const simpleFields = [
			'contactId', 'contactCode', 'contactName', 'contactEmail', 'contactAddress',
			'contactCity', 'contactCp', 'contactProvince', 'contactCountryCode',
			'desc', 'notes', 'salesChannelId', 'paymentMethodId', 'designId',
			'language', 'warehouseId', 'approveDoc', 'applyContactDefaults',
			'invoiceNum', 'numSerieId', 'currency', 'currencyChange', 'dueDate',
			'shippingAddress', 'shippingPostalCode', 'shippingCity', 'shippingProvince', 'shippingCountry',
		];

		for (const field of simpleFields) {
			if (additionalFields[field] !== undefined && additionalFields[field] !== '') {
				body[field] = additionalFields[field];
			}
		}

		if (additionalFields.items) {
			body.items = parseJsonField(additionalFields.items);
		}
		if (additionalFields.customFields) {
			body.customFields = parseJsonField(additionalFields.customFields);
		}
		if (additionalFields.tags) {
			body.tags = parseJsonField(additionalFields.tags);
		}

		return holdedApiRequest.call(this, 'POST', `/api/invoicing/v1/documents/${docType}`, body);
	}

	if (operation === 'get') {
		const docType = this.getNodeParameter('docType', index) as string;
		const documentId = this.getNodeParameter('documentId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/documents/${docType}/${documentId}`);
	}

	if (operation === 'getAll') {
		const docType = this.getNodeParameter('docType', index) as string;
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;
		const filters = this.getNodeParameter('filters', index) as IDataObject;

		const qs: IDataObject = {};
		if (filters.starttmp) qs.starttmp = filters.starttmp;
		if (filters.endtmp) qs.endtmp = filters.endtmp;
		if (filters.contactid) qs.contactid = filters.contactid;
		if (filters.paid) qs.paid = filters.paid;
		if (filters.billed) qs.billed = filters.billed;
		if (filters.sort) qs.sort = filters.sort;

		const response = await holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/documents/${docType}`, {}, qs);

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
		const docType = this.getNodeParameter('docType', index) as string;
		const documentId = this.getNodeParameter('documentId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		const body: IDataObject = {};

		const simpleFields = ['desc', 'notes', 'language', 'date', 'paymentMethod', 'warehouseId', 'salesChannelId', 'expAccountId'];
		for (const field of simpleFields) {
			if (updateFields[field] !== undefined && updateFields[field] !== '') {
				body[field] = updateFields[field];
			}
		}

		if (updateFields.items) {
			body.items = parseJsonField(updateFields.items);
		}
		if (updateFields.customFields) {
			body.customFields = parseJsonField(updateFields.customFields);
		}

		return holdedApiRequest.call(this, 'PUT', `/api/invoicing/v1/documents/${docType}/${documentId}`, body);
	}

	if (operation === 'delete') {
		const docType = this.getNodeParameter('docType', index) as string;
		const documentId = this.getNodeParameter('documentId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/invoicing/v1/documents/${docType}/${documentId}`);
	}

	if (operation === 'pay') {
		const docType = this.getNodeParameter('docType', index) as string;
		const documentId = this.getNodeParameter('documentId', index) as string;
		const amount = this.getNodeParameter('amount', index) as number;
		const paymentDate = this.getNodeParameter('paymentDate', index) as number;
		const payAdditionalFields = this.getNodeParameter('payAdditionalFields', index) as IDataObject;

		const body: IDataObject = {
			amount,
			date: paymentDate,
			...payAdditionalFields,
		};

		return holdedApiRequest.call(this, 'POST', `/api/invoicing/v1/documents/${docType}/${documentId}/pay`, body);
	}

	if (operation === 'send') {
		const docType = this.getNodeParameter('docType', index) as string;
		const documentId = this.getNodeParameter('documentId', index) as string;
		const emails = this.getNodeParameter('emails', index) as string;
		const sendAdditionalFields = this.getNodeParameter('sendAdditionalFields', index) as IDataObject;

		const body: IDataObject = {
			emails,
			...sendAdditionalFields,
		};

		return holdedApiRequest.call(this, 'POST', `/api/invoicing/v1/documents/${docType}/${documentId}/send`, body);
	}

	if (operation === 'getPdf') {
		const docType = this.getNodeParameter('docType', index) as string;
		const documentId = this.getNodeParameter('documentId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/documents/${docType}/${documentId}/pdf`);
	}

	if (operation === 'getShippedItems') {
		const docType = this.getNodeParameter('docType', index) as string;
		const documentId = this.getNodeParameter('documentId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/documents/${docType}/${documentId}/shippeditems`);
	}

	if (operation === 'shipAll') {
		const documentId = this.getNodeParameter('documentId', index) as string;
		return holdedApiRequest.call(this, 'POST', `/api/invoicing/v1/documents/salesorder/${documentId}/shipall`);
	}

	if (operation === 'shipByLines') {
		const documentId = this.getNodeParameter('documentId', index) as string;
		const lines = this.getNodeParameter('lines', index) as string;

		const body: IDataObject = {
			lines: parseJsonField(lines),
		};

		return holdedApiRequest.call(this, 'POST', `/api/invoicing/v1/documents/salesorder/${documentId}/shipbylines`, body);
	}

	if (operation === 'updateTracking') {
		const docType = this.getNodeParameter('docType', index) as string;
		const documentId = this.getNodeParameter('documentId', index) as string;
		const trackingFields = this.getNodeParameter('trackingFields', index) as IDataObject;

		return holdedApiRequest.call(this, 'POST', `/api/invoicing/v1/documents/${docType}/${documentId}/updatetracking`, trackingFields);
	}

	if (operation === 'updatePipeline') {
		const docType = this.getNodeParameter('docType', index) as string;
		const documentId = this.getNodeParameter('documentId', index) as string;
		const pipeline = this.getNodeParameter('pipeline', index) as string;

		const body: IDataObject = { pipeline };

		return holdedApiRequest.call(this, 'POST', `/api/invoicing/v1/documents/${docType}/${documentId}/pipeline/set`, body);
	}

	return {};
}
