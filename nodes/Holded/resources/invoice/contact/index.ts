import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import { holdedApiRequest } from '../../../shared/transport';

export const contactOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['contact'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new contact',
				action: 'Create a contact',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a contact',
				action: 'Delete a contact',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a contact by ID',
				action: 'Get a contact',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many contacts',
				action: 'Get many contacts',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a contact',
				action: 'Update a contact',
			},
		],
		default: 'getAll',
	},
];

export const contactFields: INodeProperties[] = [
	// ----------------------------------
	//         contact:create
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
				resource: ['contact'],
				operation: ['create'],
			},
		},
		description: 'Name of the contact',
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
				resource: ['contact'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Client Record',
				name: 'clientRecord',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Code (NIF/CIF/VAT)',
				name: 'code',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Contact Persons',
				name: 'contactPersons',
				type: 'json',
				default: '[]',
				description: 'Array of contact persons. Example: [{"name": "John", "phone": "123", "email": "john@example.com"}].',
			},
			{
				displayName: 'Custom ID',
				name: 'CustomId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Defaults',
				name: 'defaults',
				type: 'fixedCollection',
				default: {},
				options: [
					{
						displayName: 'Default Values',
						name: 'defaultValues',
						values: [
							{
								displayName: 'Accumulate In Form 347',
								name: 'accumulateInForm347',
								type: 'options',
								options: [
									{ name: 'Yes', value: 'Yes' },
									{ name: 'No', value: 'No' },
								],
								default: 'Yes',
							},
							{
								displayName: 'Currency',
								name: 'currency',
								type: 'string',
								default: '',
								description: 'Currency ISO code in lowercase (e.g., eur, usd)',
							},
							{
								displayName: 'Discount',
								name: 'discount',
								type: 'number',
								default: 0,
							},
							{
								displayName: 'Due Days',
								name: 'dueDays',
								type: 'number',
								default: 0,
							},
							{
								displayName: 'Expenses Account Name',
								name: 'expensesAccountName',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Expenses Account Record',
								name: 'expensesAccountRecord',
								type: 'number',
								default: 0,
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
								displayName: 'Payment Method ID',
								name: 'paymentMethod',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Purchases Tax',
								name: 'purchasesTax',
								type: 'number',
								default: 0,
							},
							{
								displayName: 'Purchases Taxes',
								name: 'purchasesTaxes',
								type: 'json',
								default: '[]',
								description: 'Array of tax keys',
							},
							{
								displayName: 'Sales Account Name',
								name: 'salesAccountName',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Sales Account Record',
								name: 'salesAccountRecord',
								type: 'number',
								default: 0,
							},
							{
								displayName: 'Sales Tax',
								name: 'salesTax',
								type: 'number',
								default: 0,
							},
							{
								displayName: 'Sales Taxes',
								name: 'salesTaxes',
								type: 'json',
								default: '[]',
								description: 'Array of tax keys',
							},
							{
								displayName: 'Show Country on Docs',
								name: 'showCountryOnDocs',
								type: 'boolean',
								default: false,
							},
							{
								displayName: 'Show Trade Name on Docs',
								name: 'showTradeNameOnDocs',
								type: 'boolean',
								default: false,
							},
						],
					},
				],
			},
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				placeholder: 'name@email.com',
				default: '',
			},
			{
				displayName: 'Group ID',
				name: 'groupId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'IBAN',
				name: 'iban',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Is Person',
				name: 'isperson',
				type: 'boolean',
				default: false,
				description: 'Whether the contact is a person instead of a company',
			},
			{
				displayName: 'Mobile',
				name: 'mobile',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Note',
				name: 'note',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Numbering Series',
				name: 'numberingSeries',
				type: 'fixedCollection',
				default: {},
				options: [
					{
						displayName: 'Series IDs',
						name: 'seriesIds',
						values: [
							{
								displayName: 'Invoice',
								name: 'invoice',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Proform',
								name: 'proform',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Purchases Order',
								name: 'purchasesOrder',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Receipt',
								name: 'receipt',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Sales Order',
								name: 'salesOrder',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Waybill',
								name: 'waybill',
								type: 'string',
								default: '',
							},
						],
					},
				],
			},
			{
				displayName: 'Phone',
				name: 'phone',
				type: 'string',
				default: '',
			},
			{
				displayName: 'SEPA Date',
				name: 'sepaDate',
				type: 'number',
				default: 0,
				description: 'SEPA mandate date (Unix timestamp)',
			},
			{
				displayName: 'SEPA Ref',
				name: 'sepaRef',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Shipping Addresses',
				name: 'shippingAddresses',
				type: 'json',
				default: '[]',
				description: 'Array of shipping addresses. Example: [{"name": "Main", "address": "Street 1", "city": "City", "postalCode": "12345", "province": "Province", "country": "Country"}].',
			},
			{
				displayName: 'Social Networks',
				name: 'socialNetworks',
				type: 'fixedCollection',
				default: {},
				options: [
					{
						displayName: 'Networks',
						name: 'networks',
						values: [
							{
								displayName: 'Website',
								name: 'website',
								type: 'string',
								default: '',
							},
						],
					},
				],
			},
			{
				displayName: 'Supplier Record',
				name: 'supplierRecord',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'SWIFT',
				name: 'swift',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Tags',
				name: 'tags',
				type: 'json',
				default: '[]',
				description: 'Array of tags. Example: ["tag1", "tag2"].',
			},
			{
				displayName: 'Tax Operation',
				name: 'taxOperation',
				type: 'options',
				options: [
					{ name: 'Exento', value: 'exento' },
					{ name: 'General', value: 'general' },
					{ name: 'Import/Export', value: 'impexp' },
					{ name: 'Intra', value: 'intra' },
					{ name: 'No Sujeto', value: 'nosujeto' },
					{ name: 'Recargo Equivalencia', value: 'receq' },
				],
				default: 'general',
			},
			{
				displayName: 'Type',
				name: 'type',
				type: 'options',
				options: [
					{ name: 'Client', value: 'client' },
					{ name: 'Creditor', value: 'creditor' },
					{ name: 'Debtor', value: 'debtor' },
					{ name: 'Lead', value: 'lead' },
					{ name: 'Supplier', value: 'supplier' },
				],
				default: 'client',
			},
		],
	},
	{
		displayName: 'Bill Address',
		name: 'billAddress',
		type: 'fixedCollection',
		default: {},
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['contact'],
				operation: ['create'],
			},
		},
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

	// ----------------------------------
	//         contact:get/delete
	// ----------------------------------
	{
		displayName: 'Contact ID',
		name: 'contactId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['contact'],
				operation: ['get', 'delete', 'update'],
			},
		},
		description: 'The ID of the contact',
	},

	// ----------------------------------
	//         contact:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['invoice'],
				resource: ['contact'],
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
				resource: ['contact'],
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
				resource: ['contact'],
				operation: ['getAll'],
			},
		},
		options: [
			{
				displayName: 'Custom ID',
				name: 'customId',
				type: 'string',
				default: '',
				description: 'Filter by custom ID',
			},
			{
				displayName: 'Mobile',
				name: 'mobile',
				type: 'string',
				default: '',
				description: 'Filter by mobile (exact match)',
			},
			{
				displayName: 'Phone',
				name: 'phone',
				type: 'string',
				default: '',
				description: 'Filter by phone (exact match)',
			},
		],
	},

	// ----------------------------------
	//         contact:update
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
				resource: ['contact'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Bill Address',
				name: 'billAddress',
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
				displayName: 'Client Record',
				name: 'clientRecord',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'Code (NIF/CIF/VAT)',
				name: 'code',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Defaults',
				name: 'defaults',
				type: 'fixedCollection',
				default: {},
				options: [
					{
						displayName: 'Default Values',
						name: 'defaultValues',
						values: [
							{
								displayName: 'Accumulate In Form 347',
								name: 'accumulateInForm347',
								type: 'options',
								options: [
									{ name: 'Yes', value: 'Yes' },
									{ name: 'No', value: 'No' },
								],
								default: 'Yes',
							},
							{
								displayName: 'Currency',
								name: 'currency',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Discount',
								name: 'discount',
								type: 'number',
								default: 0,
							},
							{
								displayName: 'Due Days',
								name: 'dueDays',
								type: 'number',
								default: 0,
							},
							{
								displayName: 'Expenses Account Name',
								name: 'expensesAccountName',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Expenses Account Record',
								name: 'expensesAccountRecord',
								type: 'number',
								default: 0,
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
								displayName: 'Payment Method ID',
								name: 'paymentMethod',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Purchases Tax',
								name: 'purchasesTax',
								type: 'number',
								default: 0,
							},
							{
								displayName: 'Sales Account Name',
								name: 'salesAccountName',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Sales Account Record',
								name: 'salesAccountRecord',
								type: 'number',
								default: 0,
							},
							{
								displayName: 'Sales Tax',
								name: 'salesTax',
								type: 'number',
								default: 0,
							},
							{
								displayName: 'Show Country on Docs',
								name: 'showCountryOnDocs',
								type: 'boolean',
								default: false,
							},
							{
								displayName: 'Show Trade Name on Docs',
								name: 'showTradeNameOnDocs',
								type: 'boolean',
								default: false,
							},
						],
					},
				],
			},
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				placeholder: 'name@email.com',
				default: '',
			},
			{
				displayName: 'Group ID',
				name: 'groupId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'IBAN',
				name: 'iban',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Is Person',
				name: 'isperson',
				type: 'boolean',
				default: false,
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
				displayName: 'Numbering Series',
				name: 'numberingSeries',
				type: 'fixedCollection',
				default: {},
				options: [
					{
						displayName: 'Series IDs',
						name: 'seriesIds',
						values: [
							{
								displayName: 'Invoice',
								name: 'invoice',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Proform',
								name: 'proform',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Purchases Order',
								name: 'purchasesOrder',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Receipt',
								name: 'receipt',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Sales Order',
								name: 'salesOrder',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Waybill',
								name: 'waybill',
								type: 'string',
								default: '',
							},
						],
					},
				],
			},
			{
				displayName: 'Phone',
				name: 'phone',
				type: 'string',
				default: '',
			},
			{
				displayName: 'SEPA Date',
				name: 'sepaDate',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'SEPA Ref',
				name: 'sepaRef',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Shipping Addresses',
				name: 'shippingAddresses',
				type: 'json',
				default: '[]',
				description: 'Array of shipping addresses',
			},
			{
				displayName: 'Social Networks',
				name: 'socialNetworks',
				type: 'fixedCollection',
				default: {},
				options: [
					{
						displayName: 'Networks',
						name: 'networks',
						values: [
							{
								displayName: 'Website',
								name: 'website',
								type: 'string',
								default: '',
							},
						],
					},
				],
			},
			{
				displayName: 'Supplier Record',
				name: 'supplierRecord',
				type: 'number',
				default: 0,
			},
			{
				displayName: 'SWIFT',
				name: 'swift',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Tax Operation',
				name: 'taxOperation',
				type: 'options',
				options: [
					{ name: 'Exento', value: 'exento' },
					{ name: 'General', value: 'general' },
					{ name: 'Import/Export', value: 'impexp' },
					{ name: 'Intra', value: 'intra' },
					{ name: 'No Sujeto', value: 'nosujeto' },
					{ name: 'Recargo Equivalencia', value: 'receq' },
				],
				default: 'general',
			},
			{
				displayName: 'Trade Name',
				name: 'tradeName',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Type',
				name: 'type',
				type: 'options',
				options: [
					{ name: 'Client', value: 'client' },
					{ name: 'Creditor', value: 'creditor' },
					{ name: 'Debtor', value: 'debtor' },
					{ name: 'Lead', value: 'lead' },
					{ name: 'Supplier', value: 'supplier' },
				],
				default: 'client',
			},
		],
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

export async function executeContactOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const name = this.getNodeParameter('name', index) as string;
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;
		const billAddress = this.getNodeParameter('billAddress', index) as IDataObject;

		const body: IDataObject = { name };

		// Process simple fields
		const simpleFields = [
			'CustomId', 'code', 'email', 'mobile', 'phone', 'type', 'isperson',
			'iban', 'swift', 'sepaRef', 'sepaDate', 'groupId', 'taxOperation',
			'clientRecord', 'supplierRecord', 'note',
		];

		for (const field of simpleFields) {
			if (additionalFields[field] !== undefined && additionalFields[field] !== '') {
				body[field] = additionalFields[field];
			}
		}

		// Process billAddress
		if (billAddress.addressFields) {
			body.billAddress = billAddress.addressFields;
		}

		// Process defaults
		if (additionalFields.defaults) {
			const defaultsData = additionalFields.defaults as IDataObject;
			if (defaultsData.defaultValues) {
				const defaults = defaultsData.defaultValues as IDataObject;
				// Parse JSON fields within defaults
				if (defaults.salesTaxes) {
					defaults.salesTaxes = parseJsonField(defaults.salesTaxes);
				}
				if (defaults.purchasesTaxes) {
					defaults.purchasesTaxes = parseJsonField(defaults.purchasesTaxes);
				}
				body.defaults = defaults;
			}
		}

		// Process socialNetworks
		if (additionalFields.socialNetworks) {
			const socialData = additionalFields.socialNetworks as IDataObject;
			if (socialData.networks) {
				body.socialNetworks = socialData.networks;
			}
		}

		// Process numberingSeries
		if (additionalFields.numberingSeries) {
			const seriesData = additionalFields.numberingSeries as IDataObject;
			if (seriesData.seriesIds) {
				body.numberingSeries = seriesData.seriesIds;
			}
		}

		// Process JSON array fields
		if (additionalFields.tags) {
			body.tags = parseJsonField(additionalFields.tags);
		}
		if (additionalFields.shippingAddresses) {
			body.shippingAddresses = parseJsonField(additionalFields.shippingAddresses);
		}
		if (additionalFields.contactPersons) {
			body.contactPersons = parseJsonField(additionalFields.contactPersons);
		}

		return holdedApiRequest.call(this, 'POST', '/api/invoicing/v1/contacts', body);
	}

	if (operation === 'get') {
		const contactId = this.getNodeParameter('contactId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/invoicing/v1/contacts/${contactId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;
		const filters = this.getNodeParameter('filters', index) as IDataObject;
		const qs: IDataObject = {};

		if (filters.phone) qs.phone = filters.phone;
		if (filters.mobile) qs.mobile = filters.mobile;
		if (filters.customId) qs.customId = filters.customId;

		const response = await holdedApiRequest.call(this, 'GET', '/api/invoicing/v1/contacts', {}, qs);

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
		const contactId = this.getNodeParameter('contactId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		const body: IDataObject = {};

		// Process simple fields
		const simpleFields = [
			'name', 'code', 'tradeName', 'email', 'mobile', 'phone', 'type', 'isperson',
			'iban', 'swift', 'sepaRef', 'sepaDate', 'groupId', 'taxOperation',
			'clientRecord', 'supplierRecord',
		];

		for (const field of simpleFields) {
			if (updateFields[field] !== undefined && updateFields[field] !== '') {
				body[field] = updateFields[field];
			}
		}

		// Process billAddress
		if (updateFields.billAddress) {
			const billAddressData = updateFields.billAddress as IDataObject;
			if (billAddressData.addressFields) {
				body.billAddress = billAddressData.addressFields;
			}
		}

		// Process defaults
		if (updateFields.defaults) {
			const defaultsData = updateFields.defaults as IDataObject;
			if (defaultsData.defaultValues) {
				body.defaults = defaultsData.defaultValues;
			}
		}

		// Process socialNetworks
		if (updateFields.socialNetworks) {
			const socialData = updateFields.socialNetworks as IDataObject;
			if (socialData.networks) {
				body.socialNetworks = socialData.networks;
			}
		}

		// Process numberingSeries
		if (updateFields.numberingSeries) {
			const seriesData = updateFields.numberingSeries as IDataObject;
			if (seriesData.seriesIds) {
				body.numberingSeries = seriesData.seriesIds;
			}
		}

		// Process JSON array fields
		if (updateFields.shippingAddresses) {
			body.shippingAddresses = parseJsonField(updateFields.shippingAddresses);
		}

		return holdedApiRequest.call(this, 'PUT', `/api/invoicing/v1/contacts/${contactId}`, body);
	}

	if (operation === 'delete') {
		const contactId = this.getNodeParameter('contactId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/invoicing/v1/contacts/${contactId}`);
	}

	return {};
}
