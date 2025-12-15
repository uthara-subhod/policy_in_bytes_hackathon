// _neu_generated_code__dont_modify_directly_
let instance = null;
//CORE_REFERENCE_IMPORTS
//append_imports_start

import { dirname } from 'path'; //_splitter_
import { fileURLToPath } from 'url'; //_splitter_
import { SDBaseService } from '../../services/SDBaseService'; //_splitter_
import { TracerService } from '../../services/TracerService'; //_splitter_
import log from '../../utils/Logger'; //_splitter_
//append_imports_end
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export class generate_ids_token {
  public token: any;
  public expiry: any;
  private sdService = new SDBaseService();
  private tracerService = new TracerService();
  private app;
  private serviceBasePath: string;
  private generatedMiddlewares: Object;
  private serviceName: string;

  private globalTimers: any;
  private constructor(
    app,
    generatedeMiddlewares,
    routeCall,
    middlewareCall,
    globalTimers
  ) {
    this.serviceName = 'generate_ids_token';
    this.app = app;
    this.serviceBasePath = this.app.settings.base;
    this.generatedMiddlewares = generatedeMiddlewares;
    this.globalTimers = globalTimers;
  }

  static getInstance(
    app?,
    generatedeMiddlewares?,
    routeCall?,
    middlewareCall?,
    globalTimers?
  ) {
    if (!instance) {
      instance = new generate_ids_token(
        app,
        generatedeMiddlewares,
        routeCall,
        middlewareCall,
        globalTimers
      );
    }
    instance.mountCalls(routeCall, middlewareCall);
    return instance;
  }

  private mountCalls(routeCall, middlewareCall) {
    if (routeCall) {
      this.mountAllPaths();
      this.mountAllListeners();
    }
    if (middlewareCall) {
      this.generatedMiddlewares[this.serviceName] = {};
      this.mountAllMiddlewares();
      this.mountTimers();
    }
  }

  async mountAllListeners() {
    //append_listeners
  }

  async mountTimers() {
    //appendnew_flow_generate_ids_token_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: generate_ids_token');
    //appendnew_flow_generate_ids_token_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: generate_ids_token');
    //appendnew_flow_generate_ids_token_HttpIn
  }
  //   service flows_generate_ids_token

  async getToken(parentSpanInst, ...others) {
    const spanInst = this.tracerService.createSpan('getToken', parentSpanInst);
    let bh: any = {
      input: {},
      local: {
        token: undefined,
      },
    };
    try {
      bh = this.sdService.__constructDefault(bh);
      this.tracerService.sendData(spanInst, bh);
      bh = await this.getJwt(bh, parentSpanInst);
      //appendnew_next_getToken
      return (
        // formatting output variables
        {
          input: {},
          local: {
            token: bh.local.token,
          },
        }
      );
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_sfWIl3KbhKDE3zix',
        spanInst,
        'getToken'
      );
    }
  }
  //appendnew_flow_generate_ids_token_start

  async getJwt(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan('getJwt', parentSpanInst);
    try {
      bh.local.token = this.token;
      bh.local.expiry = this.expiry;
      this.tracerService.sendData(spanInst, bh);
      bh = await this.checkTokenValid(bh, parentSpanInst);
      //appendnew_next_getJwt
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_H8I1mHJqXiwQ59dY',
        spanInst,
        'getJwt'
      );
    }
  }

  async checkTokenValid(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'checkTokenValid',
      parentSpanInst
    );
    try {
      bh.local.error_code = 'TOKEN_CHECK';
      // Check if token exists and is not expired
      bh.local.valid =
        bh.local.token && Date.now() < bh.local.expiry ? 'yes' : 'no';

      // Optional logging
      log.info(`[TOKEN_CHECK] :: Token validity: ${bh.local.valid}`);

      this.tracerService.sendData(spanInst, bh);
      bh = await this.checkJWTValidity(bh, parentSpanInst);
      //appendnew_next_checkTokenValid
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_7cjDCYRe8Zj0Aeij',
        spanInst,
        'checkTokenValid'
      );
    }
  }

  async checkJWTValidity(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'checkJWTValidity',
      parentSpanInst
    );
    try {
      if (
        this.sdService.operators['neq'](
          bh.local.valid,
          'yes',
          undefined,
          undefined
        )
      ) {
        bh = await this.idsReqData1(bh, parentSpanInst);
      }
      this.tracerService.sendData(spanInst, bh);

      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_GUskvt1QAP2Qcvir',
        spanInst,
        'checkJWTValidity'
      );
    }
  }

  async idsReqData1(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'idsReqData1',
      parentSpanInst
    );
    try {
      bh.local.error_code = 'IDS_TOKEN_REQUEST';
      // Prepare IDS token request
      bh.local.url = `${process.env.IDS_TOKEN_URL}`;

      bh.local.headers = {
        'Content-Type': 'application/x-www-form-urlencoded',
      };

      bh.local.body = {
        client_id: process.env.IDS_CLIENT_ID,
        client_secret: process.env.IDS_CLIENT_SECRET,
        grant_type: process.env.IDS_GRANT_TYPE,
      };

      // Optional logging without exposing sensitive credentials
      log.info(`[IDS_TOKEN_REQUEST] :: Prepared token request.`);

      this.tracerService.sendData(spanInst, bh);
      bh = await this.tokenRequest(bh, parentSpanInst);
      //appendnew_next_idsReqData1
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_xFbDtoXBlCsQOBMS',
        spanInst,
        'idsReqData1'
      );
    }
  }

  async tokenRequest(bh, parentSpanInst) {
    try {
      let requestOptions: any = {
        url: bh.local.url,
        timeout: 30000,
        method: 'post',
        headers: bh.local.headers,
        followRedirects: true,
        cookies: {},
        authType: undefined,
        body: bh.local.body,
        paytoqs: false,
        proxyConfig: undefined,
        tlsConfig: undefined,
        ret: 'json',
        params: {},
        username: undefined,
        password: undefined,
        token: undefined,
        useQuerystring: false,
      };
      requestOptions.rejectUnauthorized = false;
      requestOptions.tlsConfig = undefined;
      requestOptions.proxyConfig = undefined;
      let responseMsg: any = await this.sdService.httpRequest(
        requestOptions.url,
        requestOptions.timeout,
        requestOptions.method,
        requestOptions.headers,
        requestOptions.followRedirects,
        requestOptions.cookies,
        requestOptions.authType,
        requestOptions.body,
        requestOptions.paytoqs,
        requestOptions.proxyConfig,
        requestOptions.tlsConfig,
        requestOptions.ret,
        requestOptions.params,
        requestOptions.rejectUnauthorized,
        requestOptions.username,
        requestOptions.password,
        requestOptions.token
      );

      bh.local.result = responseMsg;
      bh = await this.tokenResponse(bh, parentSpanInst);
      //appendnew_next_tokenRequest
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_GFvXJSFbDWjgse63');
    }
  }

  async tokenResponse(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'tokenResponse',
      parentSpanInst
    );
    try {
      bh.local.error_code = 'IDS_TOKEN';
      // Log the result safely (avoid logging sensitive token in production)
      log.info('[IDS_TOKEN] :: Token response received');

      // Assign token if present
      if (bh.local.result?.payload?.access_token) {
        bh.local.token = bh.local.result.payload.access_token;

        // Set expiry to 1 hour from now
        const now = new Date();
        bh.local.expiry = now.getTime() + 3600 * 1000; // 3600 seconds = 1 hour
      }

      this.tracerService.sendData(spanInst, bh);
      bh = await this.setJwt(bh, parentSpanInst);
      //appendnew_next_tokenResponse
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_E8BLUmaE3SPywSsf',
        spanInst,
        'tokenResponse'
      );
    }
  }

  async setJwt(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan('setJwt', parentSpanInst);
    try {
      this.token = bh.local.token;
      this.expiry = bh.local.expiry;
      this.tracerService.sendData(spanInst, bh);
      //appendnew_next_setJwt
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_bn1euaBcJeS0DFrn',
        spanInst,
        'setJwt'
      );
    }
  }

  //appendnew_node

  // error_handler_slot
  private async errorHandler(
    bh,
    e,
    src,
    parentSpanInst?,
    functionName?
  ): Promise<any> {
    console.error(e);
    bh.error = e;
    bh.errorSource = src;
    bh.errorFunName = functionName;
    this.tracerService.sendData(parentSpanInst, bh, true);
    if (bh.web.next) {
      bh.web.next(e);
    } else {
      throw e;
    }
  }
  //appendnew_flow_generate_ids_token_Catch
}
