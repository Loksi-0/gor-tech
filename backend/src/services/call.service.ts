import ERROR_CODES from '../../shared/constants/errorCodes.js'
import CallDto from '../dtos/callDto.js'
import apiError from '../helpers/apiError.js'
import Call from '../models/Call.js'
import type { CallSchema } from '../validation/index.js'

class CallService {
  getAll = async () => {
    const calls = await Call.find()

    const callsDto = calls.map((c) => new CallDto(c))

    return callsDto
  }

  getOne = async (id: string) => {
    const call = await Call.findById(id)

    if (!call) {
      return apiError(ERROR_CODES.CALL.NOT_FOUND, 'Звонок не найден')
    }
    const callDto = new CallDto(call)

    return callDto
  }

  getActive = async () => {
    const calls = await Call.find({ isDone: false })

    const callsDto = calls.map((c) => new CallDto(c))

    return callsDto
  }

  create = async (data: CallSchema.Create) => {
    const { phone } = data

    const call = await Call.create({
      phone,
      isDone: false
    })

    const callDto = new CallDto(call)

    return callDto
  }

  setIsDone = async (data: CallSchema.SetIsDone) => {
    const { id, isDone } = data

    const call = await Call.findByIdAndUpdate(id, {
      isDone
    })

    if (!call) {
      return apiError(ERROR_CODES.CALL.NOT_FOUND, 'Звонок не найден')
    }

    const callDto = new CallDto(call)

    return callDto
  }
}

export default new CallService()
