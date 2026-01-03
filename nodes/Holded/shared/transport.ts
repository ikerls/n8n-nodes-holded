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
		responseData = (await holdedApiRequest.call(this, method, endpoint, body, qs)) as IDataObject[];

		if (Array.isArray(responseData)) {
			returnData.push(...responseData);
		}

		page++;
	} while (Array.isArray(responseData) && responseData.length === limit);

	return returnData;
}
