// _neu_generated_code__dont_modify_directly_
let instance = null;
//CORE_REFERENCE_IMPORTS
//append_imports_start

import { dirname } from 'path'; //_splitter_
import { fileURLToPath } from 'url'; //_splitter_
import { SDBaseService } from '../../services/SDBaseService'; //_splitter_
import { TracerService } from '../../services/TracerService'; //_splitter_
import log from '../../utils/Logger'; //_splitter_
import * as SSD_SERVICE_ID_sd_icXv1F4JepxLmsuu from './generate_ids_token'; //_splitter_
//append_imports_end
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export class case_data {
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
    this.serviceName = 'case_data';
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
      instance = new case_data(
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
    //appendnew_flow_case_data_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: case_data');
    //appendnew_flow_case_data_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: case_data');
    //appendnew_flow_case_data_HttpIn
  }
  //   service flows_case_data

  async caseData(parentSpanInst, cid: any = undefined, ...others) {
    const spanInst = this.tracerService.createSpan('caseData', parentSpanInst);
    let bh: any = {
      input: {
        cid,
      },
      local: {
        result: undefined,
      },
    };
    try {
      bh = this.sdService.__constructDefault(bh);
      this.tracerService.sendData(spanInst, bh);
      bh = await this.token(bh, parentSpanInst);
      //appendnew_next_caseData
      return (
        // formatting output variables
        {
          input: {},
          local: {
            result: bh.local.result,
          },
        }
      );
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_TDDUQLMnT0PcF3gl',
        spanInst,
        'caseData'
      );
    }
  }

  async updateStatus(parentSpanInst, body: any = undefined, ...others) {
    const spanInst = this.tracerService.createSpan(
      'updateStatus',
      parentSpanInst
    );
    let bh: any = {
      input: {
        body,
      },
      local: {
        result: undefined,
      },
    };
    try {
      bh = this.sdService.__constructDefault(bh);
      this.tracerService.sendData(spanInst, bh);
      bh = await this.token2(bh, parentSpanInst);
      //appendnew_next_updateStatus
      return (
        // formatting output variables
        {
          input: {},
          local: {
            result: bh.local.result,
          },
        }
      );
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_hpq41RzNXeCIbcrK',
        spanInst,
        'updateStatus'
      );
    }
  }

  async updateCase(parentSpanInst, body: any = undefined, ...others) {
    const spanInst = this.tracerService.createSpan(
      'updateCase',
      parentSpanInst
    );
    let bh: any = {
      input: {
        body,
      },
      local: {
        result: undefined,
      },
    };
    try {
      bh = this.sdService.__constructDefault(bh);
      this.tracerService.sendData(spanInst, bh);
      bh = await this.token3(bh, parentSpanInst);
      //appendnew_next_updateCase
      return (
        // formatting output variables
        {
          input: {},
          local: {
            result: bh.local.result,
          },
        }
      );
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_kFX9Az8N6yqtVkMN',
        spanInst,
        'updateCase'
      );
    }
  }
  //appendnew_flow_case_data_start

  async token(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan('token', parentSpanInst);
    try {
      const SSD_SERVICE_ID_sd_icXv1F4JepxLmsuuInstance: SSD_SERVICE_ID_sd_icXv1F4JepxLmsuu.generate_ids_token =
        SSD_SERVICE_ID_sd_icXv1F4JepxLmsuu.generate_ids_token.getInstance();
      let outputVariables =
        await SSD_SERVICE_ID_sd_icXv1F4JepxLmsuuInstance.getToken(spanInst);
      bh.local.token = outputVariables.local.token;

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_D9txAhMjxRGidnIu(bh, parentSpanInst);
      //appendnew_next_token
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_ST02XEnimxGGbwGl',
        spanInst,
        'token'
      );
    }
  }

  async sd_D9txAhMjxRGidnIu(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_D9txAhMjxRGidnIu',
      parentSpanInst
    );
    try {
      bh.local.payload = {
        cid: bh.input.cid,
      };

      bh.local.url = `${process.env.CASE_SERVICE_URL}case/instance/fetch`;
      bh.local.headers = {
        Authorization: `Bearer ${bh.local.token}`,
      };
      this.tracerService.sendData(spanInst, bh);
      bh = await this.fetchCaseCall(bh, parentSpanInst);
      //appendnew_next_sd_D9txAhMjxRGidnIu
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_D9txAhMjxRGidnIu',
        spanInst,
        'sd_D9txAhMjxRGidnIu'
      );
    }
  }

  async fetchCaseCall(bh, parentSpanInst) {
    try {
      let requestOptions: any = {
        url: bh.local.url,
        timeout: 30000,
        method: 'post',
        headers: bh.local.headers,
        followRedirects: true,
        cookies: {},
        authType: undefined,
        body: bh.local.payload,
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
      //appendnew_next_fetchCaseCall
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_yDlkpWt681XSMBk0');
    }
  }

  async token2(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan('token2', parentSpanInst);
    try {
      const SSD_SERVICE_ID_sd_icXv1F4JepxLmsuuInstance: SSD_SERVICE_ID_sd_icXv1F4JepxLmsuu.generate_ids_token =
        SSD_SERVICE_ID_sd_icXv1F4JepxLmsuu.generate_ids_token.getInstance();
      let outputVariables =
        await SSD_SERVICE_ID_sd_icXv1F4JepxLmsuuInstance.getToken(spanInst);
      bh.local.token = outputVariables.local.token;

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_lr4F4KkWylw2lg0k(bh, parentSpanInst);
      //appendnew_next_token2
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_hDVEx4wTsey7L6H7',
        spanInst,
        'token2'
      );
    }
  }

  async sd_lr4F4KkWylw2lg0k(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_lr4F4KkWylw2lg0k',
      parentSpanInst
    );
    try {
      bh.local.payload = {
        cid: bh.input.body.cid,
        status: bh.input.body.status,
      };

      bh.local.url = `${process.env.CASE_SERVICE_URL}case/instance/update-status`;
      bh.local.headers = {
        Authorization: `Bearer ${bh.local.token}`,
      };
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_eAEx1tnAmxl4OwSK(bh, parentSpanInst);
      //appendnew_next_sd_lr4F4KkWylw2lg0k
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_lr4F4KkWylw2lg0k',
        spanInst,
        'sd_lr4F4KkWylw2lg0k'
      );
    }
  }

  async sd_eAEx1tnAmxl4OwSK(bh, parentSpanInst) {
    try {
      let requestOptions: any = {
        url: bh.local.url,
        timeout: 30000,
        method: 'post',
        headers: bh.local.headers,
        followRedirects: true,
        cookies: {},
        authType: undefined,
        body: bh.local.payload,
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
      //appendnew_next_sd_eAEx1tnAmxl4OwSK
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_eAEx1tnAmxl4OwSK');
    }
  }

  async token3(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan('token3', parentSpanInst);
    try {
      const SSD_SERVICE_ID_sd_icXv1F4JepxLmsuuInstance: SSD_SERVICE_ID_sd_icXv1F4JepxLmsuu.generate_ids_token =
        SSD_SERVICE_ID_sd_icXv1F4JepxLmsuu.generate_ids_token.getInstance();
      let outputVariables =
        await SSD_SERVICE_ID_sd_icXv1F4JepxLmsuuInstance.getToken(spanInst);
      bh.local.token = outputVariables.local.token;

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_7DBb2r2PjIvGo0bL(bh, parentSpanInst);
      //appendnew_next_token3
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_FY8NKdESXYUvxuEJ',
        spanInst,
        'token3'
      );
    }
  }

  async sd_7DBb2r2PjIvGo0bL(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_7DBb2r2PjIvGo0bL',
      parentSpanInst
    );
    try {
      bh.local.payload = {
        cid: bh.input.body.cid,
        caseData: bh.input.body.caseData,
      };

      bh.local.url = `${process.env.CASE_SERVICE_URL}case/instance/update-data`;
      bh.local.headers = {
        Authorization: `Bearer ${bh.local.token}`,
      };
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_cVSxWZGkUrDEdM2Y(bh, parentSpanInst);
      //appendnew_next_sd_7DBb2r2PjIvGo0bL
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_7DBb2r2PjIvGo0bL',
        spanInst,
        'sd_7DBb2r2PjIvGo0bL'
      );
    }
  }

  async sd_cVSxWZGkUrDEdM2Y(bh, parentSpanInst) {
    try {
      let requestOptions: any = {
        url: bh.local.url,
        timeout: 30000,
        method: 'post',
        headers: bh.local.headers,
        followRedirects: true,
        cookies: {},
        authType: undefined,
        body: bh.local.payload,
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
      //appendnew_next_sd_cVSxWZGkUrDEdM2Y
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_cVSxWZGkUrDEdM2Y');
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
  //appendnew_flow_case_data_Catch
}
