import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import { DEFAULT_CLIENT_OPTIONS, type ClientOptions } from "./client-options.js";
import { RawClient } from "./core/raw-client.js";
import { Account } from "./resources/account.js";
import { Agent } from "./resources/agent.js";
import { Billing } from "./resources/billing.js";
import { Crawling } from "./resources/crawling.js";
import { Developer } from "./resources/developer.js";
import { Extraction } from "./resources/extraction.js";
import { Feedback } from "./resources/feedback.js";
import { Interact } from "./resources/interact.js";
import { Mapping } from "./resources/mapping.js";
import { Miscellaneous } from "./resources/miscellaneous.js";
import { Monitoring } from "./resources/monitoring.js";
import { ResearchApi } from "./resources/research-api.js";
import { Scraping } from "./resources/scraping.js";
import { Search } from "./resources/search.js";
import { Support } from "./resources/support.js";
import { ThreatProtection } from "./resources/threat-protection.js";
import { buildServers, type Servers } from "./servers.js";

export class FirecrawlApiClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #monitoring?: Monitoring;
  #scraping?: Scraping;
  #crawling?: Crawling;
  #mapping?: Mapping;
  #extraction?: Extraction;
  #agent?: Agent;
  #billing?: Billing;
  #miscellaneous?: Miscellaneous;
  #account?: Account;
  #search?: Search;
  #interact?: Interact;
  #feedback?: Feedback;
  #support?: Support;
  #researchApi?: ResearchApi;
  #developer?: Developer;
  #threatProtection?: ThreatProtection;

  constructor(clientOptions: Partial<ClientOptions> = {}) {
    const options = { ...DEFAULT_CLIENT_OPTIONS, ...clientOptions };

    this.#rawClient = new RawClient({
      timeout: options.timeout,
      defaultHeaders: [],
      defaultQuery: [],
      defaultPathParams: [],
      fetch: options.fetch,
    });

    this.#servers = buildServers(options.serverEnvironment, options.serverOptions);

    this.#auth = buildAuthSchemes(options);
  }

  get monitoring(): Monitoring {
    return (this.#monitoring ??= new Monitoring(this.#rawClient, this.#servers, this.#auth));
  }

  get scraping(): Scraping {
    return (this.#scraping ??= new Scraping(this.#rawClient, this.#servers, this.#auth));
  }

  get crawling(): Crawling {
    return (this.#crawling ??= new Crawling(this.#rawClient, this.#servers, this.#auth));
  }

  get mapping(): Mapping {
    return (this.#mapping ??= new Mapping(this.#rawClient, this.#servers, this.#auth));
  }

  get extraction(): Extraction {
    return (this.#extraction ??= new Extraction(this.#rawClient, this.#servers, this.#auth));
  }

  get agent(): Agent {
    return (this.#agent ??= new Agent(this.#rawClient, this.#servers, this.#auth));
  }

  get billing(): Billing {
    return (this.#billing ??= new Billing(this.#rawClient, this.#servers, this.#auth));
  }

  get miscellaneous(): Miscellaneous {
    return (this.#miscellaneous ??= new Miscellaneous(this.#rawClient, this.#servers, this.#auth));
  }

  get account(): Account {
    return (this.#account ??= new Account(this.#rawClient, this.#servers, this.#auth));
  }

  get search(): Search {
    return (this.#search ??= new Search(this.#rawClient, this.#servers, this.#auth));
  }

  get interact(): Interact {
    return (this.#interact ??= new Interact(this.#rawClient, this.#servers, this.#auth));
  }

  get feedback(): Feedback {
    return (this.#feedback ??= new Feedback(this.#rawClient, this.#servers, this.#auth));
  }

  get support(): Support {
    return (this.#support ??= new Support(this.#rawClient, this.#servers, this.#auth));
  }

  get researchApi(): ResearchApi {
    return (this.#researchApi ??= new ResearchApi(this.#rawClient, this.#servers, this.#auth));
  }

  get developer(): Developer {
    return (this.#developer ??= new Developer(this.#rawClient, this.#servers, this.#auth));
  }

  get threatProtection(): ThreatProtection {
    return (this.#threatProtection ??= new ThreatProtection(this.#rawClient, this.#servers, this.#auth));
  }
}
