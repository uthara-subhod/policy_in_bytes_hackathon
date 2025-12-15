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

  async generatePolicy(parentSpanInst, body: any = undefined, ...others) {
    const spanInst = this.tracerService.createSpan(
      'generatePolicy',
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
      //appendnew_next_generatePolicy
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
        'sd_x2vSzGeT0st5Ygq2',
        spanInst,
        'generatePolicy'
      );
    }
  }
  //appendnew_flow_flows_start

  async sd_AOJhPryCSbh8DfN2(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_AOJhPryCSbh8DfN2',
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
      //appendnew_next_sd_AOJhPryCSbh8DfN2
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_AOJhPryCSbh8DfN2',
        spanInst,
        'sd_AOJhPryCSbh8DfN2'
      );
    }
  }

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
      bh = await this.sd_9NfvGYe22uAAD0Mc(bh, parentSpanInst);
      //appendnew_next_fetchCase1
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_Bsp24lbYwdGLaafN',
        spanInst,
        'fetchCase1'
      );
    }
  }

  async sd_9NfvGYe22uAAD0Mc(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_9NfvGYe22uAAD0Mc',
      parentSpanInst
    );
    try {
      bh.local.policyNumber = `MICRO-HL-${new Date().getFullYear()}-${Math.floor(
        100000 + Math.random() * 900000
      )}`;

      bh.local.caseData = bh.local.ciResult.payload?.caseData?.data;

      // Start date
      const startDateObj = new Date();
      const startDateOnly = startDateObj.toISOString().split('T')[0];

      // End date = start date + 12 months
      const endDateObj = new Date(startDateObj);
      endDateObj.setMonth(endDateObj.getMonth() + 12);
      const endDateOnly = endDateObj.toISOString().split('T')[0];

      const caseData = {
        ...bh.local.caseData,
        policy: {
          policy_number: bh.local.policyNumber,
          coverage_amount: bh.input.body?.caseData?.coverage_amount,
          premium_amount: bh.input.body?.caseData?.premium,
          policy_term_months: 12,
          start_date: startDateOnly,
          end_date: endDateOnly,
          status: 'ACTIVE',
        },
      };

      bh.local.body = {
        cid: bh.input.body?.cid,
        caseData: caseData,
      };
      this.tracerService.sendData(spanInst, bh);
      bh = await this.policy(bh, parentSpanInst);
      //appendnew_next_sd_9NfvGYe22uAAD0Mc
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_9NfvGYe22uAAD0Mc',
        spanInst,
        'sd_9NfvGYe22uAAD0Mc'
      );
    }
  }

  async policy(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan('policy', parentSpanInst);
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
      bh = await this.sd_EEMUYVEd1Ri11aAf(bh, parentSpanInst);
      //appendnew_next_policy
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_tNtfxRgJN5hMM01y',
        spanInst,
        'policy'
      );
    }
  }

  async sd_EEMUYVEd1Ri11aAf(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_EEMUYVEd1Ri11aAf',
      parentSpanInst
    );
    try {
      console.log(bh.local.result);
      bh.local.response = {
        status_code: 200,
        data: {
          policy_number: bh.local.policyNumber,
        },
      };
      this.tracerService.sendData(spanInst, bh);
      //appendnew_next_sd_EEMUYVEd1Ri11aAf
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_EEMUYVEd1Ri11aAf',
        spanInst,
        'sd_EEMUYVEd1Ri11aAf'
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
    const catchConnectedNodes = ['sd_AOJhPryCSbh8DfN2'];
    if (catchConnectedNodes.includes(bh.errorSource)) {
      return false;
    }
    bh = await this.sd_AOJhPryCSbh8DfN2(bh, parentSpanInst);
    //appendnew_next_error
    return true;
  }
  //appendnew_flow_flows_Catch
}
