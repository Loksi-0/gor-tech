import DistrictDto from '../dtos/districtDto.js'
import District from '../models/District.js'

class DistrictService {
  get = async () => {
    const districts = await District.find()

    const districtsDto = districts.map((d) => new DistrictDto(d))

    return districtsDto
  }
}

export default new DistrictService()
