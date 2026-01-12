import deepFreeze from "deep-freeze-node";
import httpMethodConstants from "http-methods-constants";
import package from "../../package.json" with { type: 'json' };
import TAGS from "./tags.js";
import userAgent from "default-user-agent";



export default deepFreeze(
{
	cacheMaxAge: 3_600_000,
	cacheResponses: true,
	excludedKeywords: [],
	excludeExternalLinks: false,
	excludeInternalLinks: false,
	excludeLinksToSamePage: false,
	filterLevel: 1,
	honorRobotExclusions: true,
	includedKeywords: [],
	includeLink: () => true,
	includePage: () => true,
	maxSockets: Infinity,  // @todo change to `maxExternalSockets`
	maxSocketsPerHost: 1,  // @todo separate to `maxInternalSockets=5` and `maxExternalSocketsPerHost=1`
	rateLimit: 0,
	requestMethod: httpMethodConstants.HEAD,
	retryHeadCodes: [405],
	retryHeadFail: true,
	tags: TAGS,
	userAgent: userAgent(package.name, package.version)
});
