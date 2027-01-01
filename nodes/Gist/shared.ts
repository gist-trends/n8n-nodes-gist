import type { INodeProperties } from 'n8n-workflow';

/**
 * The topic a Keywords, Answers or Trendline request reads. Listed from the
 * account's searchable topics; "all" lets Gist pick the most relevant topics
 * for the query (for Trendline it reads every topic at once).
 */
export function topicProperty(show: { resource: string[]; operation: string[] }): INodeProperties {
	return {
		displayName: 'Topic Name or ID',
		name: 'topic',
		type: 'options',
		typeOptions: {
			loadOptionsMethod: 'getTopics',
		},
		default: 'all',
		required: true,
		displayOptions: { show },
		description:
			'The topic to read. Choose "All Topics" when the subject spans several areas or you are unsure. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	};
}

export const geoDescription =
	'Where the authors or creators are based, such as "UAE". Finer locations, such as "Dubai", are matched on a best-effort basis. To explore a place as the subject, put it in the query instead.';
