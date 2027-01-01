import type { INodeProperties } from 'n8n-workflow';
import { geoDescription, topicProperty } from '../../shared';

const showOnlyForAnswers = {
	resource: ['answer'],
};
const showOnlyForAsk = { ...showOnlyForAnswers, operation: ['ask'] };

export const answerDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForAnswers,
		},
		options: [
			{
				name: 'Ask',
				value: 'ask',
				action: 'Ask a question about trends',
				description:
					'Get an answer from social conversations, with citations to source posts. Costs 5 Gist units per uncached call.',
				routing: {
					request: {
						method: 'POST',
						url: '=/v1/search/{{ toPathSegment($parameter.topic) }}',
					},
				},
			},
		],
		default: 'ask',
	},
	{
		displayName: 'Query',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. what are people saying about matcha lattes?',
		displayOptions: { show: showOnlyForAsk },
		description:
			'A question or subject focused on one thing at a time (max 400 characters). Ask about a single angle rather than bundling several.',
		routing: {
			send: {
				type: 'body',
				property: 'query',
			},
		},
	},
	topicProperty(showOnlyForAsk),
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: showOnlyForAsk },
		options: [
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
			{
				displayName: 'Include Content Analysis',
				name: 'content',
				type: 'boolean',
				default: false,
				description:
					'Whether to also explain how posts present the subject, such as formats, hooks and angles',
				routing: {
					send: {
						type: 'body',
						property: 'content',
					},
				},
			},
			{
				displayName: 'Weeks',
				name: 'weeks',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 12,
				},
				default: 4,
				description: 'How many recent complete weeks the answer draws on',
				routing: {
					send: {
						type: 'body',
						property: 'weeks',
					},
				},
			},
		],
	},
];
