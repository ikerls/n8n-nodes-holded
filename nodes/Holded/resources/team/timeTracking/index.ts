import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';
import {
	holdedApiRequest,
	holdedApiRequestAllItems,
	extractArrayFromResponse,
} from '../../../shared/transport';

export const timeTrackingOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['timeTracking'],
			},
		},
		options: [
			{
				name: 'Clock In',
				value: 'clockIn',
				description: 'Start counting employee time-tracking',
				action: 'Clock in an employee',
			},
			{
				name: 'Clock Out',
				value: 'clockOut',
				description: 'End counting employee time-tracking',
				action: 'Clock out an employee',
			},
			{
				name: 'Create',
				value: 'create',
				description: 'Create a time-tracking entry for an employee',
				action: 'Create a time tracking entry',
			},
			{
				name: 'Delete',
				value: 'delete',
				description: 'Delete a time-tracking entry',
				action: 'Delete a time tracking entry',
			},
			{
				name: 'Get',
				value: 'get',
				description: 'Get a specific time-tracking entry',
				action: 'Get a time tracking entry',
			},
			{
				name: 'Get Many',
				value: 'getAll',
				description: 'Get many time-tracking entries',
				action: 'Get many time tracking entries',
			},
			{
				name: 'Get Many for Employee',
				value: 'getAllForEmployee',
				description: 'Get all time-tracking entries for an employee',
				action: 'Get time tracking entries for an employee',
			},
			{
				name: 'Pause',
				value: 'pause',
				description: 'Pause employee time-tracking',
				action: 'Pause time tracking',
			},
			{
				name: 'Unpause',
				value: 'unpause',
				description: 'Unpause employee time-tracking',
				action: 'Unpause time tracking',
			},
			{
				name: 'Update',
				value: 'update',
				description: 'Update a time-tracking entry',
				action: 'Update a time tracking entry',
			},
		],
		default: 'getAll',
	},
];

export const timeTrackingFields: INodeProperties[] = [
	// ----------------------------------
	//         timeTracking:create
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
				resource: ['timeTracking'],
				operation: [
					'create',
					'getAllForEmployee',
					'clockIn',
					'clockOut',
					'pause',
					'unpause',
				],
			},
		},
		description: 'The ID of the employee',
	},
	{
		displayName: 'Start Time',
		name: 'startTmp',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['timeTracking'],
				operation: ['create'],
			},
		},
		description: 'Start timestamp (Unix timestamp)',
	},
	{
		displayName: 'End Time',
		name: 'endTmp',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['timeTracking'],
				operation: ['create'],
			},
		},
		description: 'End timestamp (Unix timestamp)',
	},

	// ----------------------------------
	//         timeTracking:get/update/delete
	// ----------------------------------
	{
		displayName: 'Time Tracking ID',
		name: 'timeTrackingId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['timeTracking'],
				operation: ['get', 'update', 'delete'],
			},
		},
		description: 'The ID of the time-tracking entry',
	},

	// ----------------------------------
	//         timeTracking:update
	// ----------------------------------
	{
		displayName: 'Start Time',
		name: 'startTmpUpdate',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['timeTracking'],
				operation: ['update'],
			},
		},
		description: 'Start timestamp (Unix timestamp)',
	},
	{
		displayName: 'End Time',
		name: 'endTmpUpdate',
		type: 'string',
		required: true,
		default: '',
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['timeTracking'],
				operation: ['update'],
			},
		},
		description: 'End timestamp (Unix timestamp)',
	},

	// ----------------------------------
	//         timeTracking:getAll
	// ----------------------------------
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['timeTracking'],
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
				resource: ['timeTracking'],
				operation: ['getAll'],
				returnAll: [false],
			},
		},
		description: 'Max number of results to return',
	},

	// ----------------------------------
	//         timeTracking:clockIn
	// ----------------------------------
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['timeTracking'],
				operation: ['clockIn'],
			},
		},
		options: [
			{
				displayName: 'Location',
				name: 'location',
				type: 'string',
				default: '',
				description: 'Location information',
			},
		],
	},

	// ----------------------------------
	//         timeTracking:clockOut/pause/unpause
	// ----------------------------------
	{
		displayName: 'Options',
		name: 'geoOptions',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: {
			show: {
				api: ['team'],
				resource: ['timeTracking'],
				operation: ['clockOut', 'pause', 'unpause'],
			},
		},
		options: [
			{
				displayName: 'Latitude',
				name: 'latitude',
				type: 'string',
				default: '',
				placeholder: '-7.45556',
				description: 'Latitude coordinate',
			},
			{
				displayName: 'Longitude',
				name: 'longitude',
				type: 'string',
				default: '',
				placeholder: '55.55765',
				description: 'Longitude coordinate',
			},
		],
	},
];

export async function executeTimeTrackingOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const operation = this.getNodeParameter('operation', index) as string;

	if (operation === 'create') {
		const employeeId = this.getNodeParameter('employeeId', index) as string;
		const startTmp = this.getNodeParameter('startTmp', index) as string;
		const endTmp = this.getNodeParameter('endTmp', index) as string;

		const body: IDataObject = {
			startTmp,
			endTmp,
		};

		return holdedApiRequest.call(this, 'POST', `/api/team/v1/employees/${employeeId}/times`, body);
	}

	if (operation === 'get') {
		const timeTrackingId = this.getNodeParameter('timeTrackingId', index) as string;
		return holdedApiRequest.call(this, 'GET', `/api/team/v1/employees/times/${timeTrackingId}`);
	}

	if (operation === 'getAll') {
		const returnAll = this.getNodeParameter('returnAll', index) as boolean;

		if (returnAll) {
			return holdedApiRequestAllItems.call(this, 'GET', '/api/team/v1/employees/times');
		}

		const limit = this.getNodeParameter('limit', index) as number;
		const response = await holdedApiRequest.call(
			this,
			'GET',
			'/api/team/v1/employees/times',
			{},
			{ limit },
		);
		const items = extractArrayFromResponse(response as IDataObject);
		return items.slice(0, limit);
	}

	if (operation === 'getAllForEmployee') {
		const employeeId = this.getNodeParameter('employeeId', index) as string;
		return holdedApiRequest.call(
			this,
			'GET',
			`/api/team/v1/employees/${employeeId}/times`,
		) as Promise<IDataObject[]>;
	}

	if (operation === 'update') {
		const timeTrackingId = this.getNodeParameter('timeTrackingId', index) as string;
		const startTmp = this.getNodeParameter('startTmpUpdate', index) as string;
		const endTmp = this.getNodeParameter('endTmpUpdate', index) as string;

		const body: IDataObject = {
			startTmp,
			endTmp,
		};

		return holdedApiRequest.call(
			this,
			'PUT',
			`/api/team/v1/employees/times/${timeTrackingId}`,
			body,
		);
	}

	if (operation === 'delete') {
		const timeTrackingId = this.getNodeParameter('timeTrackingId', index) as string;
		return holdedApiRequest.call(this, 'DELETE', `/api/team/v1/employees/times/${timeTrackingId}`);
	}

	if (operation === 'clockIn') {
		const employeeId = this.getNodeParameter('employeeId', index) as string;
		const options = this.getNodeParameter('options', index) as IDataObject;

		const body: IDataObject = {};
		if (options.location) {
			body.location = options.location;
		}

		return holdedApiRequest.call(
			this,
			'POST',
			`/api/team/v1/employees/${employeeId}/times/clockin`,
			body,
		);
	}

	if (operation === 'clockOut') {
		const employeeId = this.getNodeParameter('employeeId', index) as string;
		const options = this.getNodeParameter('geoOptions', index) as IDataObject;

		const body: IDataObject = {};
		if (options.latitude) {
			body.latitude = options.latitude;
		}
		if (options.longitude) {
			body.longitude = options.longitude;
		}

		return holdedApiRequest.call(
			this,
			'POST',
			`/api/team/v1/employees/${employeeId}/times/clockout`,
			body,
		);
	}

	if (operation === 'pause') {
		const employeeId = this.getNodeParameter('employeeId', index) as string;
		const options = this.getNodeParameter('geoOptions', index) as IDataObject;

		const body: IDataObject = {};
		if (options.latitude) {
			body.latitude = options.latitude;
		}
		if (options.longitude) {
			body.longitude = options.longitude;
		}

		return holdedApiRequest.call(
			this,
			'POST',
			`/api/team/v1/employees/${employeeId}/times/pause`,
			body,
		);
	}

	if (operation === 'unpause') {
		const employeeId = this.getNodeParameter('employeeId', index) as string;
		const options = this.getNodeParameter('geoOptions', index) as IDataObject;

		const body: IDataObject = {};
		if (options.latitude) {
			body.latitude = options.latitude;
		}
		if (options.longitude) {
			body.longitude = options.longitude;
		}

		return holdedApiRequest.call(
			this,
			'POST',
			`/api/team/v1/employees/${employeeId}/times/unpause`,
			body,
		);
	}

	return {};
}
