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

  async predict(parentSpanInst, body: any = undefined, ...others) {
    const spanInst = this.tracerService.createSpan('predict', parentSpanInst);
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
      bh = await this.sd_gjxuk9grg0aUj1Zw(bh, parentSpanInst);
      //appendnew_next_predict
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
        'sd_HVh3OnYA1OonkI2O',
        spanInst,
        'predict'
      );
    }
  }
  //appendnew_flow_flows_start

  async sd_gjxuk9grg0aUj1Zw(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_gjxuk9grg0aUj1Zw',
      parentSpanInst
    );
    try {
      function getMockRiskProbability({
        jobStabilityScore,
        locationRiskIndex,
        age,
      }) {
        // Clamp inputs
        jobStabilityScore = Math.min(1, Math.max(0, jobStabilityScore));
        locationRiskIndex = Math.min(1, Math.max(0, locationRiskIndex));
        age = Number(age);

        // Base risk calculation
        let probability =
          (1 - jobStabilityScore) * 0.5 +
          locationRiskIndex * 0.3 +
          (age < 25 || age > 55 ? 0.15 : 0.05);

        // Controlled randomness (±5%)
        const noise = Math.random() * 0.1 - 0.05;
        probability += noise;

        // Clamp & round
        probability = Math.min(1, Math.max(0, probability));
        return Math.round(probability * 100) / 100;
      }

      const jobStabilityScore = Number(
        bh.input.body?.job_stability_score ?? 0.5
      );
      const locationRiskIndex = Number(
        bh.input.body?.location_risk_index ?? 0.5
      );
      const age = Number(bh.input.body?.age ?? 35);

      bh.local.response = {
        status_code: 200,
        data: {
          claim_probability: getMockRiskProbability({
            jobStabilityScore,
            locationRiskIndex,
            age,
          }),
        },
      };

      this.tracerService.sendData(spanInst, bh);
      //appendnew_next_sd_gjxuk9grg0aUj1Zw
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_gjxuk9grg0aUj1Zw',
        spanInst,
        'sd_gjxuk9grg0aUj1Zw'
      );
    }
  }

  async sd_Qf9LjRGiVDdIegqT(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_Qf9LjRGiVDdIegqT',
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
      //appendnew_next_sd_Qf9LjRGiVDdIegqT
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_Qf9LjRGiVDdIegqT',
        spanInst,
        'sd_Qf9LjRGiVDdIegqT'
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
    const catchConnectedNodes = ['sd_Qf9LjRGiVDdIegqT'];
    if (catchConnectedNodes.includes(bh.errorSource)) {
      return false;
    }
    bh = await this.sd_Qf9LjRGiVDdIegqT(bh, parentSpanInst);
    //appendnew_next_error
    return true;
  }
  //appendnew_flow_flows_Catch
}
