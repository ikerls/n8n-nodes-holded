import type {
	IExecuteFunctions,
	IHttpRequestMethods,
	IDataObject,
	IHttpRequestOptions,
} from 'n8n-workflow';

export async function holdedApiRequest(
	this: IExecuteFunctions,
	method: IHttpRequestMethods,
	endpoint: string,
	body: IDataObject = {},
	qs: IDataObject = {},
): Promise<IDataObject | IDataObject[]> {
	const options: IHttpRequestOptions = {
		method,
		url: `https://api.holded.com${endpoint}`,
		qs,
		json: true,
	};

	if (Object.keys(body).length > 0) {
		options.body = body;
	}

	return this.helpers.httpRequestWithAuthentication.call(this, 'holdedApi', options);
}

export function extractArrayFromResponse(response: IDataObject | IDataObject[]): IDataObject[] {
	// If response is already an array, return it
	if (Array.isArray(response)) {
		return response;
	}

	// Find the first property that is an array (e.g., employees, employeesTimeTracking, etc.)
	for (const key of Object.keys(response)) {
		if (Array.isArray(response[key])) {
			return response[key] as IDataObject[];
		}
	}

	return [];
}

export async function holdedApiRequestAllItems(
	this: IExecuteFunctions,
	method: IHttpRequestMethods,
	endpoint: string,
	body: IDataObject = {},
	qs: IDataObject = {},
): Promise<IDataObject[]> {
	const returnData: IDataObject[] = [];
	let page = 1;
	const limit = 50;
	let responseData: IDataObject[];

	do {
		qs.page = page;
		qs.limit = limit;
		const response = (await holdedApiRequest.call(this, method, endpoint, body, qs)) as IDataObject;

		responseData = extractArrayFromResponse(response);

		if (responseData.length > 0) {
			returnData.push(...responseData);
		}

		page++;
	} while (responseData.length === limit);

	return returnData;
}
