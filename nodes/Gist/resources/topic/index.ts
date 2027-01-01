import type { INodeProperties } from 'n8n-workflow';

const showOnlyForTopics = {
	resource: ['topic'],
};

export const topicDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForTopics,
		},
		options: [
			{
				name: 'List',
				value: 'list',
				action: 'List topics',
				description: 'List the topics this account can search. Free: uses no Gist units.',
				routing: {
					request: {
						method: 'GET',
						url: '/v1/topics',
					},
					output: {
						postReceive: [
							{
								type: 'rootProperty',
								properties: {
									property: 'topics',
								},
							},
							{
								type: 'filter',
								properties: {
									pass: '={{ $responseItem.searchable === true }}',
								},
							},
						],
					},
				},
			},
		],
		default: 'list',
	},
];
