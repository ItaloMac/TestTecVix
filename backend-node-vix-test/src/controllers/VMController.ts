import { Response } from "express";
import { CustomRequest } from "../types/custom";
import { VMService } from "../services/VMService";
import { STATUS_CODE } from "../constants/statusCode";

export class VMController {
  constructor() {}
  private vMService = new VMService();

  async getById(req: CustomRequest<unknown>, res: Response) {
    const { idVM } = req.params;
    const result = await this.vMService.getById(Number(idVM));
    return res.status(STATUS_CODE.OK).json(result);
  }

  async listAll(req: CustomRequest<unknown>, res: Response) {
    const result = await this.vMService.listAll(req.query);
    return res.status(STATUS_CODE.OK).json(result);
  }

  async createVM(req: CustomRequest<unknown>, res: Response) {
    const result = await this.vMService.createNewVM(req.body);
    return res.status(STATUS_CODE.CREATED).json(result);
  }

  async updateVM(req: CustomRequest<unknown>, res: Response) {
    const { idVM } = req.params;
    const result = await this.vMService.updateVM(Number(idVM), req.body);
    return res.status(STATUS_CODE.OK).json(result);
  }

  async deleteVM(req: CustomRequest<unknown>, res: Response) {
    const { idVM } = req.params;
    const result = await this.vMService.deleteVM(Number(idVM));
    return res.status(STATUS_CODE.OK).json(result);
  }

  async startVM(req: CustomRequest<unknown>, res: Response) {
    const { idVM } = req.params;
    const result = await this.vMService.startVM(Number(idVM));
    return res.status(STATUS_CODE.OK).json(result);
  }

  async stopVM(req: CustomRequest<unknown>, res: Response) {
    const { idVM } = req.params;
    const result = await this.vMService.stopVM(Number(idVM));
    return res.status(STATUS_CODE.OK).json(result);
  }

  async metrics(req: CustomRequest<unknown>, res: Response) {
    const { idVM } = req.params;
    const result = await this.vMService.getMetricsByVM(Number(idVM));
    return res.status(200).json(result);
  }
}
