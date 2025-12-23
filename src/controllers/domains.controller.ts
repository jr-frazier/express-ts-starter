import { Request, Response } from 'express';
import {QuerySchema} from "../schemas/global";
import {filterSearch, paginateData} from "../utils/helperFunctions";

const domains = [
    { id: 1, name: 'example.com' },
    { id: 2, name: 'test.com' },
    { id: 3, name: 'example.org' },
    { id: 4, name: 'myexample.net' },
    { id: 5, name: 'domain.com' },
    { id: 6, name: 'sample.io' },
    { id: 7, name: 'demo.dev' },
    { id: 8, name: 'website.co' },
    { id: 9, name: 'apphub.app' },
    { id: 10, name: 'cloudhost.net' },
    { id: 11, name: 'mydomain.org' },
    { id: 12, name: 'techstack.io' },
    { id: 13, name: 'frontend.dev' },
    { id: 14, name: 'backend.dev' },
    { id: 15, name: 'fullstack.dev' },
    { id: 16, name: 'datastore.io' },
    { id: 17, name: 'analytics.co' },
    { id: 18, name: 'monitoring.app' },
    { id: 19, name: 'statuspage.net' },
    { id: 20, name: 'authservice.io' },
    { id: 21, name: 'payments.co' },
    { id: 22, name: 'billing.app' },
    { id: 23, name: 'notifications.io' },
    { id: 24, name: 'emailservice.net' },
    { id: 25, name: 'searchengine.io' },
    { id: 26, name: 'indexer.dev' },
    { id: 27, name: 'contenthub.co' },
    { id: 28, name: 'mediahost.app' },
    { id: 29, name: 'fileserver.net' },
    { id: 30, name: 'apigateway.io' },
    { id: 31, name: 'loadbalancer.dev' },
    { id: 32, name: 'edgecache.net' },
    { id: 33, name: 'cdnservice.io' },
    { id: 34, name: 'dnsmanager.co' },
    { id: 35, name: 'sslprovider.app' }
];


// ... existing code ...
export const getPrimaryDomains = (req: Request, res: Response) => {
    const parseResult = QuerySchema.safeParse(req.query);

    if (!parseResult.success) {
        // Use error.issues directly
        return res.status(400).json({
            message: 'Invalid query parameters',
            errors: parseResult.error.issues.map(issue => ({
                field: issue.path.join('.'),
                message: issue.message,
                code: issue.code
            }))
        });
    }

    const { search, pageNumber, pageSize } = parseResult.data;

    const filteredDomains = filterSearch(search, domains, 'name');

    const totalItems = filteredDomains.length;
    const totalPages = Math.ceil(totalItems / pageSize);
    const paginatedData = paginateData(filteredDomains, pageNumber, pageSize);

    res.json({
        pageNumber,
        pageSize,
        totalItems,
        totalPages,
        data: paginatedData
    });
};
// ... existing code ...