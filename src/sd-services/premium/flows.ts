// _neu_generated_code__dont_modify_directly_
let instance = null;
//CORE_REFERENCE_IMPORTS
//append_imports_start

import { dirname } from 'path'; //_splitter_
import { fileURLToPath } from 'url'; //_splitter_
import { SDBaseService } from '../../services/SDBaseService'; //_splitter_
import { TracerService } from '../../services/TracerService'; //_splitter_
import log from '../../utils/Logger'; //_splitter_
import * as SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5 from '../utils/case_data'; //_splitter_
//append_imports_end
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export class flows {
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
    this.serviceName = 'flows';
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
      instance = new flows(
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
    //appendnew_flow_flows_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: flows');
    //appendnew_flow_flows_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: flows');
    //appendnew_flow_flows_HttpIn
  }
  //   service flows_flows

  async rule(parentSpanInst, body: any = undefined, ...others) {
    const spanInst = this.tracerService.createSpan('rule', parentSpanInst);
    let bh: any = {
      input: {
        body,
      },
      local: {
        response: undefined,
      },
    };
    try {
      bh = this.sdService.__constructDefault(bh);
      this.tracerService.sendData(spanInst, bh);
      bh = await this.fetchCase1(bh, parentSpanInst);
      //appendnew_next_rule
      return (
        // formatting output variables
        {
          input: {},
          local: {
            response: bh.local.response,
          },
        }
      );
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_8UkyYjt3Eq4OsnDV',
        spanInst,
        'rule'
      );
    }
  }
  //appendnew_flow_flows_start

  async fetchCase1(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'fetchCase1',
      parentSpanInst
    );
    try {
      const SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5Instance: SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5.case_data =
        SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5.case_data.getInstance();
      let outputVariables =
        await SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5Instance.caseData(
          spanInst,
          bh.input.body?.cid
        );
      bh.local.ciResult = outputVariables.local.result;

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_bS8ggBmDAwkV9yf9(bh, parentSpanInst);
      //appendnew_next_fetchCase1
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_7qgFALEUw7RfEJmR',
        spanInst,
        'fetchCase1'
      );
    }
  }

  async sd_bS8ggBmDAwkV9yf9(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_bS8ggBmDAwkV9yf9',
      parentSpanInst
    );
    try {
      bh.local.caseData = bh.local.ciResult.payload?.caseData?.data;

      bh.local.url = process.env.REELS_URL;
      // bh.local.token = process.env.REELS_CMS_TOKEN;

      let id = process.env.ELIGIBILITY_RULE_ID;

      bh.local.body = {
        workflowId: id,
        version: process.env.TAG,
        inputObj: bh.input.body,
        subFlowIDs: [],
      };

      bh.local.headers = {
        token: process.env.REELS_TOKEN,
      };

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_rF58zkUCKWCsqhdA(bh, parentSpanInst);
      //appendnew_next_sd_bS8ggBmDAwkV9yf9
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_bS8ggBmDAwkV9yf9',
        spanInst,
        'sd_bS8ggBmDAwkV9yf9'
      );
    }
  }

  async sd_rF58zkUCKWCsqhdA(bh, parentSpanInst) {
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
        token: bh.local.token,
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
      bh = await this.sd_ZFDnMIR8PX1stayG(bh, parentSpanInst);
      //appendnew_next_sd_rF58zkUCKWCsqhdA
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_rF58zkUCKWCsqhdA');
    }
  }

  async sd_ZFDnMIR8PX1stayG(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_ZFDnMIR8PX1stayG',
      parentSpanInst
    );
    try {
      bh.local.response = {
        status_code: 200,
        data: bh.local.result.payload.result,
      };

      bh.local.body = {
        cid: bh.input.body.cid,
        caseData: {
          ...bh.local.caseData,
          eligibility_result: {
            ...bh.local.result.payload.result,
            claim_probability: bh.input.body?.claim_probability,
          },
        },
      };
      this.tracerService.sendData(spanInst, bh);
      bh = await this.updateEligibilityResult(bh, parentSpanInst);
      //appendnew_next_sd_ZFDnMIR8PX1stayG
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_ZFDnMIR8PX1stayG',
        spanInst,
        'sd_ZFDnMIR8PX1stayG'
      );
    }
  }

  async updateEligibilityResult(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'updateEligibilityResult',
      parentSpanInst
    );
    try {
      const SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5Instance: SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5.case_data =
        SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5.case_data.getInstance();
      let outputVariables =
        await SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5Instance.updateCase(
          spanInst,
          bh.local.body
        );
      bh.local.result = outputVariables.local.result;

      this.tracerService.sendData(spanInst, bh);
      //appendnew_next_updateEligibilityResult
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_3KBfkb8XsUZfirH7',
        spanInst,
        'updateEligibilityResult'
      );
    }
  }

  async sd_XDTMpZECsXvWjB6A(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_XDTMpZECsXvWjB6A',
      parentSpanInst
    );
    try {
      bh.local.response = {
        status_code: 500,
        data: {
          error: 'Error Fetching Case data',
        },
      };
      this.tracerService.sendData(spanInst, bh);
      //appendnew_next_sd_XDTMpZECsXvWjB6A
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_XDTMpZECsXvWjB6A',
        spanInst,
        'sd_XDTMpZECsXvWjB6A'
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
    if (
      false ||
      (await this.error(bh, parentSpanInst))
      /*appendnew_next_Catch*/
    ) {
      return bh;
    } else {
      if (bh.web.next) {
        bh.web.next(e);
      } else {
        throw e;
      }
    }
  }
  async error(bh, parentSpanInst) {
    const catchConnectedNodes = ['sd_XDTMpZECsXvWjB6A'];
    if (catchConnectedNodes.includes(bh.errorSource)) {
      return false;
    }
    bh = await this.sd_XDTMpZECsXvWjB6A(bh, parentSpanInst);
    //appendnew_next_error
    return true;
  }
  //appendnew_flow_flows_Catch
}
