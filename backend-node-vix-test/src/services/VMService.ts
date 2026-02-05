import { VMModel } from "../models/VMModel";
import { vMCreatedSchema } from "../types/validations/VM/createVM";
import { AppError } from "../errors/AppError";
import { ERROR_MESSAGE } from "../constants/erroMessages";
import { STATUS_CODE } from "../constants/statusCode";
import { vMUpdatedSchema } from "../types/validations/VM/updateVM";
import { vmListAllSchema } from "../types/validations/VM/vmListAll";
import { getIO } from "../socket";
import { generateVMMetricsHistory } from "../mocks/vmMetrics.mock";
import { hashPassword } from "../utils/password";

export class VMService {
  constructor() {}

  private vMModel = new VMModel();

  async getById(idVM: number) {
    return this.vMModel.getById(idVM);
  }

  async listAll(query: unknown) {
    const validQuery = vmListAllSchema.parse(query);
    return this.vMModel.listAll({
      query: validQuery,
    });
  }

  async createNewVM(data: unknown) {
    const validateData = vMCreatedSchema.parse(data);
    const hashedPass = await hashPassword(validateData.pass);
    validateData.pass = hashedPass;

    const createdVM = await this.vMModel.createNewVM({
      ...validateData,
      status: "RUNNING",
    });

    const io = getIO();
    io.emit("vm:created", {
      vm: createdVM,
      message: `VM ${createdVM.vmName} foi criada`,
    });

    return createdVM;
  }

  async updateVM(idVM: number, data: unknown) {
    const validateDataSchema = vMUpdatedSchema.parse(data);
    const oldVM = await this.getById(idVM);

    if (!oldVM) {
      throw new AppError(ERROR_MESSAGE.NOT_FOUND, STATUS_CODE.NOT_FOUND);
    }

    const updatedVM = await this.vMModel.updateVM(idVM, validateDataSchema);

    const io = getIO();
    io.emit("vm:updated", {
      vm: updatedVM,
      message: `VM ${updatedVM.vmName} foi atualizada`,
    });

    return updatedVM;
  }

  async deleteVM(idVM: number) {
    const oldVM = await this.getById(idVM);
    if (!oldVM) {
      throw new AppError(ERROR_MESSAGE.NOT_FOUND, STATUS_CODE.NOT_FOUND);
    }

    const deletedVm = await this.vMModel.deleteVM(idVM);

    const io = getIO();
    io.emit("vm:deleted", {
      idVM,
      message: `VM ${oldVM.vmName} foi deletada`,
    });

    return deletedVm;
  }

  async startVM(idVM: number) {
    const vm = await this.getById(idVM);

    if (!vm) {
      throw new AppError(ERROR_MESSAGE.NOT_FOUND, STATUS_CODE.NOT_FOUND);
    }

    if (vm.status === "RUNNING") {
      throw new AppError("VM is already running", STATUS_CODE.BAD_REQUEST);
    }

    if (vm.deletedAt) {
      throw new AppError("Cannot start deleted VM", STATUS_CODE.BAD_REQUEST);
    }

    const io = getIO();

    io.emit("vm:status-change", {
      idVM,
      status: "STARTING",
      message: `VM ${vm.vmName} está iniciando...`,
    });

    const updatedVM = await this.vMModel.updateVM(idVM, {
      status: "RUNNING",
    });

    io.emit("vm:status-change", {
      idVM,
      status: "RUNNING",
      message: `VM ${vm.vmName} iniciada com sucesso`,
      vm: updatedVM,
    });

    return updatedVM;
  }

  async stopVM(idVM: number) {
    const vm = await this.getById(idVM);

    if (!vm) {
      throw new AppError(ERROR_MESSAGE.NOT_FOUND, STATUS_CODE.NOT_FOUND);
    }

    if (vm.status === "STOPPED") {
      throw new AppError("VM is already stopped", STATUS_CODE.BAD_REQUEST);
    }

    if (vm.deletedAt) {
      throw new AppError("Cannot stop deleted VM", STATUS_CODE.BAD_REQUEST);
    }

    const io = getIO();

    io.emit("vm:status-change", {
      idVM,
      status: "STOPPING",
      message: `VM ${vm.vmName} está parando...`,
    });

    const updatedVM = await this.vMModel.updateVM(idVM, {
      status: "STOPPED",
    });

    io.emit("vm:status-change", {
      idVM,
      status: "STOPPED",
      message: `VM ${vm.vmName} parada com sucesso`,
      vm: updatedVM,
    });

    return updatedVM;
  }

  async getMetricsByVM(idVM: number) {
    return {
      idVM,
      vmName: `VM-${idVM}`,
      metrics: generateVMMetricsHistory(),
    };
  }
}
