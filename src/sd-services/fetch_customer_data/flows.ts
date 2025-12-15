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

  async getCustomerData(parentSpanInst, body: any = undefined, ...others) {
    const spanInst = this.tracerService.createSpan(
      'getCustomerData',
      parentSpanInst
    );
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
      //appendnew_next_getCustomerData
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
        'sd_JfOsY79351c8iJSi',
        spanInst,
        'getCustomerData'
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
      bh = await this.sd_CCWiAAyik7FzV8XS(bh, parentSpanInst);
      //appendnew_next_fetchCase1
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_dSOL9S1MBqTNSysM',
        spanInst,
        'fetchCase1'
      );
    }
  }

  async sd_CCWiAAyik7FzV8XS(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_CCWiAAyik7FzV8XS',
      parentSpanInst
    );
    try {
      bh.local.url = process.env.REELS_URL;
      // bh.local.token = process.env.REELS_CMS_TOKEN;

      let id = process.env.JOB_RULE_ID;
      const caseData = bh.local.ciResult.payload?.caseData?.data;

      const body = {
        industry: caseData?.customer?.industry_type,
        tenure_months: caseData?.customer?.tenure_months,
        employment_type: caseData?.customer?.employment_type,
        income_consistency: caseData?.customer?.income_consistency,
      };

      bh.local.body = {
        workflowId: id,
        version: process.env.TAG,
        inputObj: body,
        subFlowIDs: [],
      };

      bh.local.headers = {
        token: process.env.REELS_TOKEN,
      };

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_fNRJhFJ1JXEgCrjb(bh, parentSpanInst);
      //appendnew_next_sd_CCWiAAyik7FzV8XS
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_CCWiAAyik7FzV8XS',
        spanInst,
        'sd_CCWiAAyik7FzV8XS'
      );
    }
  }

  async sd_fNRJhFJ1JXEgCrjb(bh, parentSpanInst) {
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
      bh = await this.sd_8oWzjv68RIXWE5ws(bh, parentSpanInst);
      //appendnew_next_sd_fNRJhFJ1JXEgCrjb
      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_fNRJhFJ1JXEgCrjb');
    }
  }

  async sd_8oWzjv68RIXWE5ws(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_8oWzjv68RIXWE5ws',
      parentSpanInst
    );
    try {
      const caseData = bh.local.ciResult.payload?.caseData?.data;

      bh.local.response = {
        status_code: 200,
        data: {
          age: caseData?.customer?.age,
          monthly_income: caseData?.alternative_risk_data?.income,
          upi_txn_count: caseData?.alternative_risk_data?.upi_txn_count,
          location_risk_index:
            caseData?.customer?.location?.location_risk_index,
          climate_risk_score: caseData?.customer?.location?.climate_risk_score,
          dependents: caseData?.alternative_risk_data?.dependents,
          job_stability_score:
            bh.local.result.payload.result?.job_stability_score || 0,
          avg_upi_value: caseData?.alternative_risk_data?.avg_upi_value,
          bill_payment_punctuality:
            caseData?.alternative_risk_data?.bill_payment_punctuality,
          bmi: caseData?.health_lifestyle?.bmi,
          smoker: caseData?.health_lifestyle?.smoker,
          exercise_frequency: caseData?.health_lifestyle?.smoker,
        },
      };
      this.tracerService.sendData(spanInst, bh);
      //appendnew_next_sd_8oWzjv68RIXWE5ws
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_8oWzjv68RIXWE5ws',
        spanInst,
        'sd_8oWzjv68RIXWE5ws'
      );
    }
  }

  async sd_humkg6pkfV9CRphY(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_humkg6pkfV9CRphY',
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
      //appendnew_next_sd_humkg6pkfV9CRphY
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_humkg6pkfV9CRphY',
        spanInst,
        'sd_humkg6pkfV9CRphY'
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
    const catchConnectedNodes = ['sd_humkg6pkfV9CRphY'];
    if (catchConnectedNodes.includes(bh.errorSource)) {
      return false;
    }
    bh = await this.sd_humkg6pkfV9CRphY(bh, parentSpanInst);
    //appendnew_next_error
    return true;
  }
  //appendnew_flow_flows_Catch
}
