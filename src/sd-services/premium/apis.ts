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
import * as SSD_SERVICE_ID_sd_xt6Vdk5WQ0xlhMjS from './flows'; //_splitter_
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
      `${this.serviceBasePath}/eligibility`,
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
          bh = await this.sd_t47sqlgHKzJ8geWn(bh, parentSpanInst);
          //appendnew_next_sd_iHyBo5UmV9ahR8pG
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_iHyBo5UmV9ahR8pG');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );

    this.app['post'](
      `${this.serviceBasePath}/eligibility/medium`,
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
          bh = await this.sd_p8dDRbZLs1zwhUya(bh, parentSpanInst);
          //appendnew_next_sd_qzpxzZonqT6DkYX4
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_qzpxzZonqT6DkYX4');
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

  async sd_t47sqlgHKzJ8geWn(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_t47sqlgHKzJ8geWn',
      parentSpanInst
    );
    try {
      this.tracerService.sendData(spanInst, bh);
      bh = await this.rule(bh, parentSpanInst);
      //appendnew_next_sd_t47sqlgHKzJ8geWn
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_t47sqlgHKzJ8geWn',
        spanInst,
        'sd_t47sqlgHKzJ8geWn'
      );
    }
  }

  async rule(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan('rule', parentSpanInst);
    try {
      const SSD_SERVICE_ID_sd_xt6Vdk5WQ0xlhMjSInstance: SSD_SERVICE_ID_sd_xt6Vdk5WQ0xlhMjS.flows =
        SSD_SERVICE_ID_sd_xt6Vdk5WQ0xlhMjS.flows.getInstance();
      let outputVariables =
        await SSD_SERVICE_ID_sd_xt6Vdk5WQ0xlhMjSInstance.rule(
          spanInst,
          bh.input.body
        );
      bh.local.response = outputVariables.local.response;

      this.tracerService.sendData(spanInst, bh);
      await this.sd_C6jOWElRS8DqQGtT(bh, parentSpanInst);
      //appendnew_next_rule
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_570aXoVKfzzKgakq',
        spanInst,
        'rule'
      );
    }
  }

  async sd_C6jOWElRS8DqQGtT(bh, parentSpanInst) {
    try {
      bh.web.res
        .status(bh.local.response.status_code)
        .send(bh.local.response.data);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_C6jOWElRS8DqQGtT');
    }
  }

  async sd_p8dDRbZLs1zwhUya(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_p8dDRbZLs1zwhUya',
      parentSpanInst
    );
    try {
      this.tracerService.sendData(spanInst, bh);
      bh = await this.rule2(bh, parentSpanInst);
      //appendnew_next_sd_p8dDRbZLs1zwhUya
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_p8dDRbZLs1zwhUya',
        spanInst,
        'sd_p8dDRbZLs1zwhUya'
      );
    }
  }

  async rule2(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan('rule2', parentSpanInst);
    try {
      const SSD_SERVICE_ID_sd_xt6Vdk5WQ0xlhMjSInstance: SSD_SERVICE_ID_sd_xt6Vdk5WQ0xlhMjS.flows =
        SSD_SERVICE_ID_sd_xt6Vdk5WQ0xlhMjS.flows.getInstance();
      let outputVariables =
        await SSD_SERVICE_ID_sd_xt6Vdk5WQ0xlhMjSInstance.rule(
          spanInst,
          bh.input.body
        );
      bh.local.response = outputVariables.local.response;

      this.tracerService.sendData(spanInst, bh);
      await this.sd_qToco7vxKoaJOC5g(bh, parentSpanInst);
      //appendnew_next_rule2
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_sjpwOFPCbPmY9zsd',
        spanInst,
        'rule2'
      );
    }
  }

  async sd_qToco7vxKoaJOC5g(bh, parentSpanInst) {
    try {
      bh.web.res
        .status(bh.local.response.status_code)
        .send(bh.local.response.data);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_qToco7vxKoaJOC5g');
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
