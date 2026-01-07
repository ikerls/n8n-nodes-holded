import type { INodeProperties, IExecuteFunctions, IDataObject } from 'n8n-workflow';

// Contact
import {
	contactOperations,
	contactFields,
	executeContactOperation,
} from './contact';

// Contact Group
import {
	contactGroupOperations,
	contactGroupFields,
	executeContactGroupOperation,
} from './contactGroup';

// Product
import {
	productOperations,
	productFields,
	executeProductOperation,
} from './product';

// Warehouse
import {
	warehouseOperations,
	warehouseFields,
	executeWarehouseOperation,
} from './warehouse';

// Tax
import {
	taxOperations,
	taxFields,
	executeTaxOperation,
} from './tax';

// Treasury
import {
	treasuryOperations,
	treasuryFields,
	executeTreasuryOperation,
} from './treasury';

// Numbering Series
import {
	numberingSeriesOperations,
	numberingSeriesFields,
	executeNumberingSeriesOperation,
} from './numberingSeries';

// Expenses Account
import {
	expensesAccountOperations,
	expensesAccountFields,
	executeExpensesAccountOperation,
} from './expensesAccount';

// Sales Channel
import {
	salesChannelOperations,
	salesChannelFields,
	executeSalesChannelOperation,
} from './salesChannel';

// Payment
import {
	paymentOperations,
	paymentFields,
	executePaymentOperation,
} from './payment';

// Document
import {
	documentOperations,
	documentFields,
	executeDocumentOperation,
} from './document';

// Service
import {
	serviceOperations,
	serviceFields,
	executeServiceOperation,
} from './service';

export const invoiceResources: INodeProperties = {
	displayName: 'Resource',
	name: 'resource',
	type: 'options',
	noDataExpression: true,
	displayOptions: {
		show: {
			api: ['invoice'],
		},
	},
	options: [
		{
			name: 'Contact',
			value: 'contact',
		},
		{
			name: 'Contact Group',
			value: 'contactGroup',
		},
		{
			name: 'Document',
			value: 'document',
		},
		{
			name: 'Expenses Account',
			value: 'expensesAccount',
		},
		{
			name: 'Numbering Sery',
			value: 'numberingSeries',
		},
		{
			name: 'Payment',
			value: 'payment',
		},
		{
			name: 'Product',
			value: 'product',
		},
		{
			name: 'Sales Channel',
			value: 'salesChannel',
		},
		{
			name: 'Service',
			value: 'service',
		},
		{
			name: 'Tax',
			value: 'tax',
		},
		{
			name: 'Treasury',
			value: 'treasury',
		},
		{
			name: 'Warehouse',
			value: 'warehouse',
		},
	],
	default: 'document',
};

export const invoiceOperations: INodeProperties[] = [
	...contactOperations,
	...contactGroupOperations,
	...productOperations,
	...warehouseOperations,
	...taxOperations,
	...treasuryOperations,
	...numberingSeriesOperations,
	...expensesAccountOperations,
	...salesChannelOperations,
	...paymentOperations,
	...documentOperations,
	...serviceOperations,
];

export const invoiceFields: INodeProperties[] = [
	...contactFields,
	...contactGroupFields,
	...productFields,
	...warehouseFields,
	...taxFields,
	...treasuryFields,
	...numberingSeriesFields,
	...expensesAccountFields,
	...salesChannelFields,
	...paymentFields,
	...documentFields,
	...serviceFields,
];

export async function executeInvoiceOperation(
	this: IExecuteFunctions,
	index: number,
): Promise<IDataObject | IDataObject[]> {
	const resource = this.getNodeParameter('resource', index) as string;

	switch (resource) {
		case 'contact':
			return executeContactOperation.call(this, index);
		case 'contactGroup':
			return executeContactGroupOperation.call(this, index);
		case 'product':
			return executeProductOperation.call(this, index);
		case 'warehouse':
			return executeWarehouseOperation.call(this, index);
		case 'tax':
			return executeTaxOperation.call(this, index);
		case 'treasury':
			return executeTreasuryOperation.call(this, index);
		case 'numberingSeries':
			return executeNumberingSeriesOperation.call(this, index);
		case 'expensesAccount':
			return executeExpensesAccountOperation.call(this, index);
		case 'salesChannel':
			return executeSalesChannelOperation.call(this, index);
		case 'payment':
			return executePaymentOperation.call(this, index);
		case 'document':
			return executeDocumentOperation.call(this, index);
		case 'service':
			return executeServiceOperation.call(this, index);
		default:
			throw new Error(`Unknown resource: ${resource}`);
	}
}
