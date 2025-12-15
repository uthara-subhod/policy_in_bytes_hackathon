// _neu_generated_code__dont_modify_directly_
let instance = null;
//CORE_REFERENCE_IMPORTS
//append_imports_start

import cookieParser from 'cookie-parser'; //_splitter_
import { dirname } from 'path'; //_splitter_
import { fileURLToPath } from 'url'; //_splitter_
import { SDBaseService } from '../../services/SDBaseService'; //_splitter_
import { TracerService } from '../../services/TracerService'; //_splitter_
import log from '../../utils/Logger'; //_splitter_
import * as SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5 from '../utils/case_data'; //_splitter_
import * as SSD_SERVICE_ID_sd_P5eQ6igiYVuSpp0c from './flows'; //_splitter_
//append_imports_end
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export class apis {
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
    this.serviceName = 'apis';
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
      instance = new apis(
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
    //appendnew_flow_apis_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: apis');
    //appendnew_flow_apis_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: apis');

    this.app['post'](
      `${this.serviceBasePath}/policy/generate`,
      cookieParser(),
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'pre',
        this.generatedMiddlewares
      ),

      async (req, res, next) => {
        let bh: any = {};
        try {
          bh = this.sdService.__constructDefault(
            { local: {}, input: {} },
            req,
            res,
            next
          );
          let parentSpanInst = null;
          bh = await this.sd_EFoYviG1KEHWd1Jp(bh, parentSpanInst);
          //appendnew_next_sd_68ugaNCmjjpBBZzf
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_68ugaNCmjjpBBZzf');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );

    this.app['post'](
      `${this.serviceBasePath}/update-status`,
      cookieParser(),
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'pre',
        this.generatedMiddlewares
      ),

      async (req, res, next) => {
        let bh: any = {};
        try {
          bh = this.sdService.__constructDefault(
            { local: {}, input: {} },
            req,
            res,
            next
          );
          let parentSpanInst = null;
          bh = await this.sd_gekaOieMznEEN9xH(bh, parentSpanInst);
          //appendnew_next_sd_zOZY5c6dTEOlkN82
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_zOZY5c6dTEOlkN82');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );
    //appendnew_flow_apis_HttpIn
  }
  //   service flows_apis

  //appendnew_flow_apis_start

  async sd_EFoYviG1KEHWd1Jp(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_EFoYviG1KEHWd1Jp',
      parentSpanInst
    );
    try {
      this.tracerService.sendData(spanInst, bh);
      bh = await this.policy(bh, parentSpanInst);
      //appendnew_next_sd_EFoYviG1KEHWd1Jp
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_EFoYviG1KEHWd1Jp',
        spanInst,
        'sd_EFoYviG1KEHWd1Jp'
      );
    }
  }

  async policy(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan('policy', parentSpanInst);
    try {
      const SSD_SERVICE_ID_sd_P5eQ6igiYVuSpp0cInstance: SSD_SERVICE_ID_sd_P5eQ6igiYVuSpp0c.flows =
        SSD_SERVICE_ID_sd_P5eQ6igiYVuSpp0c.flows.getInstance();
      let outputVariables =
        await SSD_SERVICE_ID_sd_P5eQ6igiYVuSpp0cInstance.generatePolicy(
          spanInst,
          bh.input.body
        );
      bh.local.response = outputVariables.local.response;

      this.tracerService.sendData(spanInst, bh);
      await this.sd_VjmwKX62ZhrmJPM1(bh, parentSpanInst);
      //appendnew_next_policy
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_67kk9JRY3ltIDU6k',
        spanInst,
        'policy'
      );
    }
  }

  async sd_VjmwKX62ZhrmJPM1(bh, parentSpanInst) {
    try {
      bh.web.res
        .status(bh.local.response.status_code)
        .send(bh.local.response.data);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_VjmwKX62ZhrmJPM1');
    }
  }

  async sd_gekaOieMznEEN9xH(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_gekaOieMznEEN9xH',
      parentSpanInst
    );
    try {
      this.tracerService.sendData(spanInst, bh);
      bh = await this.status(bh, parentSpanInst);
      //appendnew_next_sd_gekaOieMznEEN9xH
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_gekaOieMznEEN9xH',
        spanInst,
        'sd_gekaOieMznEEN9xH'
      );
    }
  }

  async status(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan('status', parentSpanInst);
    try {
      const SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5Instance: SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5.case_data =
        SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5.case_data.getInstance();
      let outputVariables =
        await SSD_SERVICE_ID_sd_VpfaHmGBtP7I48y5Instance.updateStatus(
          spanInst,
          bh.input.body
        );
      bh.local.response = outputVariables.local.result;

      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_zQo6ELRKeGWl18om(bh, parentSpanInst);
      //appendnew_next_status
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_Z74EuNyVeCSLoKoV',
        spanInst,
        'status'
      );
    }
  }

  async sd_zQo6ELRKeGWl18om(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_zQo6ELRKeGWl18om',
      parentSpanInst
    );
    try {
      bh.local.response = {
        status_code: 200,
        data: {
          updated: true,
        },
      };
      this.tracerService.sendData(spanInst, bh);
      await this.sd_Hf0NiICiqaG3MwLn(bh, parentSpanInst);
      //appendnew_next_sd_zQo6ELRKeGWl18om
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_zQo6ELRKeGWl18om',
        spanInst,
        'sd_zQo6ELRKeGWl18om'
      );
    }
  }

  async sd_Hf0NiICiqaG3MwLn(bh, parentSpanInst) {
    try {
      bh.web.res
        .status(bh.local.response.status_code)
        .send(bh.local.response.data);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_Hf0NiICiqaG3MwLn');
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
  //appendnew_flow_apis_Catch
}
