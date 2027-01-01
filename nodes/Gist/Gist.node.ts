import {
	NodeConnectionTypes,
	type ILoadOptionsFunctions,
	type INodePropertyOptions,
	type INodeType,
	type INodeTypeDescription,
} from 'n8n-workflow';
import { answerDescription } from './resources/answer';
import { keywordDescription } from './resources/keyword';
import { topicDescription } from './resources/topic';
import { trendlineDescription } from './resources/trendline';

const BASE_URL = 'https://gist-api.the-alt.co';

export class Gist implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Gist Social Intelligence',
		name: 'gist',
		icon: { light: 'file:gist.svg', dark: 'file:gist.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			"Discover a category's hot topics and emerging keywords, add them to your n8n workflows and AI agents. Based on Instagram, TikTok and X.",
		defaults: {
			name: 'Gist Social Intelligence',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'gistApi', required: true }],
		requestDefaults: {
			baseURL: BASE_URL,
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Answer',
						value: 'answer',
					},
					{
						name: 'Keyword',
						value: 'keyword',
					},
					{
						name: 'Topic',
						value: 'topic',
					},
					{
						name: 'Trendline',
						value: 'trendline',
					},
				],
				default: 'keyword',
			},
			...answerDescription,
			...keywordDescription,
			...topicDescription,
			...trendlineDescription,
		],
	};

	methods = {
		loadOptions: {
			async getTopics(this: ILoadOptionsFunctions): Promise<INodePropertyOptions[]> {
				const response = (await this.helpers.httpRequestWithAuthentication.call(this, 'gistApi', {
					method: 'GET',
					url: `${BASE_URL}/v1/topics`,
					json: true,
				})) as { topics?: Array<{ topicId: string; topicName?: string; searchable?: boolean }> };

				const topics = (response.topics ?? [])
					.filter((topic) => topic.searchable)
					.map((topic) => ({ name: topic.topicName || topic.topicId, value: topic.topicId }));

				return [{ name: 'All Topics', value: 'all' }, ...topics];
			},
		},
	};
}
