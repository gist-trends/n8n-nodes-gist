import type { INodeProperties } from 'n8n-workflow';
import { geoDescription, topicProperty } from '../../shared';

const showOnlyForKeywords = {
	resource: ['keyword'],
};
const showOnlyForDiscover = { ...showOnlyForKeywords, operation: ['discover'] };

export const keywordDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForKeywords,
		},
		options: [
			{
				name: 'Discover',
				value: 'discover',
				action: 'Discover trending keywords',
				description:
					'Find trends in social conversations about a query, with context, a signal score, related keywords and source posts. Costs 5 Gist units per uncached call.',
				routing: {
					request: {
						method: 'POST',
						url: '=/v1/keywords/{{ toPathSegment($parameter.topic) }}',
					},
				},
			},
		],
		default: 'discover',
	},
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. solo backpacking travellers',
		displayOptions: { show: showOnlyForDiscover },
		description: 'The subject or market segment to explore (max 400 characters)',
		routing: {
			send: {
				type: 'body',
				property: 'query',
			},
		},
	},
	topicProperty(showOnlyForDiscover),
	{
		displayName: 'Mode',
		name: 'mode',
		type: 'options',
		options: [
			{
				name: 'Emerging',
				value: 'emerging',
				description: 'Trends gaining attention in the latest week: new ideas, angles and topics',
			},
			{
				name: 'Prevalent',
				value: 'prevalent',
				description: 'Trends prominent in the latest week: the current state of the conversation',
			},
		],
		default: 'emerging',
		displayOptions: { show: showOnlyForDiscover },
		routing: {
			send: {
				type: 'body',
				property: 'mode',
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: showOnlyForDiscover },
		options: [
			{
				displayName: 'Format',
				name: 'format',
				type: 'options',
				options: [
					{
						name: 'JSON',
						value: 'json',
						description: 'Structured trends in the signals field',
					},
					{
						name: 'Text',
						value: 'text',
						description: 'A short prose overview in the read field, with signals empty',
					},
				],
				default: 'json',
				routing: {
					send: {
						type: 'body',
						property: 'format',
					},
				},
			},
			{
				displayName: 'Geo',
				name: 'geo',
				type: 'string',
				default: '',
				placeholder: 'e.g. UAE',
				description: geoDescription,
				routing: {
					send: {
						type: 'body',
						property: 'geo',
					},
				},
			},
		],
	},
];
