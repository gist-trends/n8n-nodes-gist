import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class GistApi implements ICredentialType {
	name = 'gistApi';

	displayName = 'Gist Social Intelligence API';

	icon = { light: 'file:../nodes/Gist/gist.svg', dark: 'file:../nodes/Gist/gist.dark.svg' } as const;

	documentationUrl = 'https://github.com/gist-trends/n8n-nodes-gist?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			placeholder: 'gist_sk_live_...',
			description:
				'Create a key in the Gist dashboard under API keys: https://gist.the-alt.co/dashboard/keys',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	// Listing topics is free, so testing a credential costs no Gist units.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://gist-api.the-alt.co',
			url: '/v1/topics',
		},
	};
}
