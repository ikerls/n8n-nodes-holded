import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import {
	holdedApiRequest,
	holdedApiRequestAllItems,
	extractArrayFromResponse,
} from '../../../shared/transport';

export const employeeOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['employee'],
			},
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				description: 'Create a new employee',
				action: 'Create an employee',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete an employee',
				action: 'Delete an employee',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get an employee by ID',
				action: 'Get an employee',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many employees',
				action: 'Get many employees',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update an employee',
				action: 'Update an employee',
			},
		],
		default: 'getAll',
	},
];

export const employeeFields: INodeProperties[] = [
	// ----------------------------------
	//         employee:create
	// ----------------------------------
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['employee'],
				operation: ['create'],
			},
		},
		description: 'First name of the employee',
	},
	{
		displayName: 'Last Name',
		name: 'lastName',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['employee'],
				operation: ['create'],
			},
		},
		description: 'Last name of the employee',
	},
	{
		displayName: 'Email',
		name: 'email',
		type: 'string',
		placeholder: 'name@email.com',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['employee'],
				operation: ['create'],
			},
		},
		description: 'Email address of the employee',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['employee'],
				operation: ['create'],
			},
		},
		options: [
			{
				displayName: 'Send Invite',
				name: 'sendInvite',
				type: 'boolean',
				default: false,
				description: 'Whether to send an invitation email to the employee',
			},
		],
	},

	// ----------------------------------
	//         employee:get/delete
	// ----------------------------------
	{
		displayName: 'Employee ID',
		name: 'employeeId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['employee'],
				operation: ['get', 'delete', 'update'],
			},
		},
		description: 'The ID of the employee',
	},

	// ----------------------------------
	//         employee:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['employee'],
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
				api: ['team'],
				resource: ['employee'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         employee:update
	// ----------------------------------
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['employee'],
				operation: ['update'],
			},
		},
		options: [
			{
				displayName: 'Address',
				name: 'address',
				type: 'fixedCollection',
				default: {},
				description: 'Employee address',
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
								description: 'Street address',
							},
							{
								displayName: 'City',
								name: 'city',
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
							{
								displayName: 'Country',
								name: 'country',
								type: 'string',
								default: '',
							},
						],
					},
				],
			},
			{
				displayName: 'Code (NIF)',
				name: 'code',
				type: 'string',
				default: '',
				description: 'National ID number',
			},
			{
				displayName: 'Date of Birth',
				name: 'dateOfBirth',
				type: 'string',
				default: '',
				description: 'Date of birth in dd/mm/yyyy format',
			},
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				placeholder: 'name@email.com',
				default: '',
				description: 'Email address of the employee',
			},
			{
				displayName: 'Fiscal Address',
				name: 'fiscalAddress',
				type: 'fixedCollection',
				default: {},
				description: 'Fiscal address (requires fiscalResidence to be false)',
				options: [
					{
						displayName: 'Fiscal Address Fields',
						name: 'fiscalAddressFields',
						values: [
							{
								displayName: 'ID Number',
								name: 'idNum',
								type: 'string',
								default: '',
							},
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
								displayName: 'City of Birth',
								name: 'cityOfBirth',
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
							{
								displayName: 'Country',
								name: 'country',
								type: 'string',
								default: '',
							},
							{
								displayName: 'Country of Birth',
								name: 'countryOfBirth',
								type: 'string',
								default: '',
							},
							{
								displayName: 'End Situation Date',
								name: 'endSituationDate',
								type: 'string',
								default: '',
							},
						],
					},
				],
			},
			{
				displayName: 'Fiscal Residence',
				name: 'fiscalResidence',
				type: 'boolean',
				default: true,
				description: 'Whether the employee has fiscal residence (set to false to use fiscal address)',
			},
			{
				displayName: 'Gender',
				name: 'gender',
				type: 'options',
				options: [
					{ name: 'Female', value: 'female' },
					{ name: 'Male', value: 'male' },
				],
				default: 'male',
				description: 'Gender of the employee',
			},
			{
				displayName: 'Holded User ID',
				name: 'holdedUserId',
				type: 'string',
				default: '',
				description: 'Holded user ID to link',
			},
			{
				displayName: 'IBAN',
				name: 'iban',
				type: 'string',
				default: '',
				description: 'Bank account IBAN',
			},
			{
				displayName: 'Last Name',
				name: 'lastName',
				type: 'string',
				default: '',
				description: 'Last name of the employee',
			},
			{
				displayName: 'Main Email',
				name: 'mainEmail',
				type: 'string',
				placeholder: 'name@email.com',
				default: '',
				description: 'Main email address',
			},
			{
				displayName: 'Main Language',
				name: 'mainLanguage',
				type: 'options',
				options: [
					{ name: 'Catalan', value: 'Catalan' },
					{ name: 'Croatian', value: 'Croatian' },
					{ name: 'Czech', value: 'Czech' },
					{ name: 'Danish', value: 'Danish' },
					{ name: 'Dutch', value: 'Dutch' },
					{ name: 'English', value: 'English' },
					{ name: 'English (Canada)', value: 'English(Canada)' },
					{ name: 'English (UK)', value: 'English(UK)' },
					{ name: 'English (US)', value: 'English(US)' },
					{ name: 'Euskera', value: 'Euskera' },
					{ name: 'Finnish', value: 'Finnish' },
					{ name: 'French', value: 'French' },
					{ name: 'Galician', value: 'Galician' },
					{ name: 'German (Deutsch)', value: 'German(Deutsch)' },
					{ name: 'Greek', value: 'Greek' },
					{ name: 'Irish', value: 'Irish' },
					{ name: 'Italian', value: 'Italian' },
					{ name: 'Norwegian', value: 'Norwegian' },
					{ name: 'Polish', value: 'Polish' },
					{ name: 'Portuguese', value: 'Portuguese' },
					{ name: 'Portuguese (Brazil)', value: 'Portuguese(Brazil)' },
					{ name: 'Portuguese (Portugal)', value: 'Portuguese(Portugal)' },
					{ name: 'Russian', value: 'Russian' },
					{ name: 'Spanish', value: 'Spanish' },
					{ name: 'Spanish (Argentina)', value: 'Spanish(Argentina)' },
					{ name: 'Spanish (Colombia)', value: 'Spanish(Colombia)' },
					{ name: 'Spanish (Mexico)', value: 'Spanish(Mexico)' },
					{ name: 'Spanish (Spain)', value: 'Spanish(Spain)' },
					{ name: 'Swedish', value: 'Swedish' },
				],
				default: 'English',
				description: 'Main language of the employee',
			},
			{
				displayName: 'Mobile',
				name: 'mobile',
				type: 'string',
				default: '',
				description: 'Mobile phone number',
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'First name of the employee',
			},
			{
				displayName: 'Nationality',
				name: 'nationality',
				type: 'string',
				default: '',
				description: 'Nationality of the employee',
			},
			{
				displayName: 'Phone',
				name: 'phone',
				type: 'string',
				default: '',
				description: 'Phone number',
			},
			{
				displayName: 'Reporting To',
				name: 'reportingTo',
				type: 'string',
				default: '',
				description: 'Employee ID of the manager',
			},
			{
				displayName: 'Social Security Number',
				name: 'socialSecurityNum',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Teams',
				name: 'teams',
				type: 'json',
				default: '[]',
				description: 'Array of team IDs. Example: ["teamId1", "teamId2"].',
			},
			{
				displayName: 'Time Off Policy ID',
				name: 'timeOffPolicyId',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Time Off Supervisors',
				name: 'timeOffSupervisors',
				type: 'json',
				default: '[]',
				description: 'Array of employee IDs. Example: ["employeeId1", "employeeId2"].',
			},
			{
				displayName: 'Workplace ID',
				name: 'workplace',
				type: 'string',
				default: '',
			},
		],
	},
];

export async function executeEmployeeOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const name = this.getNodeParameter('name', index) as string;
		const lastName = this.getNodeParameter('lastName', index) as string;
		const email = this.getNodeParameter('email', index) as string;
		const additionalFields = this.getNodeParameter('additionalFields', index) as IDataObject;

		const body: IDataObject = {
			name,
			lastName,
			email,
			...additionalFields,
		};

		return holdedApiRequest.call(this, 'POST', '/api/team/v1/employees', body);
	}

	if (operation === 'get') {
		const employeeId = this.getNodeParameter('employeeId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/team/v1/employees/${employeeId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;

		if (returnAll) {
			return holdedApiRequestAllItems.call(this, 'GET', '/api/team/v1/employees');
		}

		const limit = this.getNodeParameter('limit', index) as number;
		const response = await holdedApiRequest.call(
			this,
			'GET',
			'/api/team/v1/employees',
			{},
			{ limit },
		);
		const items = extractArrayFromResponse(response as IDataObject);
		return items.slice(0, limit);
	}

	if (operation === 'update') {
		const employeeId = this.getNodeParameter('employeeId', index) as string;
		const updateFields = this.getNodeParameter('updateFields', index) as IDataObject;

		const body: IDataObject = {};

		// Process simple fields
		const simpleFields = [
			'code',
			'dateOfBirth',
			'email',
			'fiscalResidence',
			'gender',
			'holdedUserId',
			'iban',
			'lastName',
			'mainEmail',
			'mainLanguage',
			'mobile',
			'name',
			'nationality',
			'phone',
			'reportingTo',
			'socialSecurityNum',
			'timeOffPolicyId',
			'workplace',
		];

		for (const field of simpleFields) {
			if (updateFields[field] !== undefined && updateFields[field] !== '') {
				body[field] = updateFields[field];
			}
		}

		// Process address (nested object)
		if (updateFields.address) {
			const addressData = updateFields.address as IDataObject;
			if (addressData.addressFields) {
				body.address = addressData.addressFields;
			}
		}

		// Process fiscalAddress (nested object)
		if (updateFields.fiscalAddress) {
			const fiscalAddressData = updateFields.fiscalAddress as IDataObject;
			if (fiscalAddressData.fiscalAddressFields) {
				body.fiscalAddress = fiscalAddressData.fiscalAddressFields;
			}
		}

		// Process teams (json array)
		if (updateFields.teams !== undefined && updateFields.teams !== '[]') {
			let teams = updateFields.teams;
			if (typeof teams === 'string') {
				try {
					teams = JSON.parse(teams);
				} catch (e) {
					// If parsing fails, ignore
				}
			}
			if (Array.isArray(teams) && teams.length > 0) {
				body.teams = teams;
			}
		}

		// Process timeOffSupervisors (json array)
		if (updateFields.timeOffSupervisors !== undefined && updateFields.timeOffSupervisors !== '[]') {
			let supervisors = updateFields.timeOffSupervisors;
			if (typeof supervisors === 'string') {
				try {
					supervisors = JSON.parse(supervisors);
				} catch (e) {
					// If parsing fails, ignore
				}
			}
			if (Array.isArray(supervisors) && supervisors.length > 0) {
				body.timeOffSupervisors = supervisors;
			}
		}

		return holdedApiRequest.call(this, 'PUT', `/api/team/v1/employees/${employeeId}`, body);
	}

	if (operation === 'delete') {
		const employeeId = this.getNodeParameter('employeeId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/team/v1/employees/${employeeId}`);
	}

	return {};
}
