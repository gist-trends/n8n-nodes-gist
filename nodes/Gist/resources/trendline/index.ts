import type { INodeProperties } from 'n8n-workflow';
import { topicProperty } from '../../shared';

const showOnlyForTrendlines = {
	resource: ['trendline'],
};
const showOnlyForGet = { ...showOnlyForTrendlines, operation: ['get'] };

export const trendlineDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForTrendlines,
		},
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get a trendline for a phrase',
				description:
					"Get a week-by-week attention index (0-100, where 100 is the phrase's own peak week). Costs 0.5 Gist units per uncached call.",
				routing: {
					request: {
						method: 'POST',
						url: '=/v1/trendline/{{ toPathSegment($parameter.topic) }}',
					},
				},
			},
		],
		default: 'get',
	},
	{
		displayName: 'Phrase',
		name: 'phrase',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. matcha latte',
		displayOptions: { show: showOnlyForGet },
		description: 'The phrase to trace (max 120 characters). Short phrases of 2-4 words find the most signal.',
		routing: {
			send: {
				type: 'body',
				property: 'phrase',
			},
		},
	},
	topicProperty(showOnlyForGet),
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: { show: showOnlyForGet },
		options: [
			{
				displayName: 'Geo',
				name: 'geo',
				type: 'string',
				default: '',
				placeholder: 'e.g. india+uk',
				description:
					'Countries where creators are based: a country name or ISO-2 code, or several joined with "+". Cities and regions are not accepted.',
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
