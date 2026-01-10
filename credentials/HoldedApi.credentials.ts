import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class HoldedApi implements ICredentialType {
	name = 'holdedApi';

	displayName = 'Holded API';

	icon: Icon = 'file:../nodes/Holded/holded.svg';

	documentationUrl = 'https://developers.holded.com/';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'The API key for Holded. Go to Settings > Developers > New API Key to generate one.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				key: '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.holded.com',
			url: '/api/invoices/v1/documents/invoice',
			method: 'GET',
			qs: {
				limit: 1,
			},
		},
	};
}
