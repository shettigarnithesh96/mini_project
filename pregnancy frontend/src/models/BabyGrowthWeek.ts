export interface BabyGrowthWeekProps {
  weekNumber: number
  lengthCm: number
  weightG: number
  sizeName: string
  imagePath: string
}

export class BabyGrowthWeek implements BabyGrowthWeekProps {
  weekNumber: number
  lengthCm: number
  weightG: number
  sizeName: string
  imagePath: string

  constructor({ weekNumber, lengthCm, weightG, sizeName, imagePath }: BabyGrowthWeekProps) {
    this.weekNumber = weekNumber
    this.lengthCm = lengthCm
    this.weightG = weightG
    this.sizeName = sizeName
    this.imagePath = imagePath
  }

  static fromJson(json: any) {
    return new BabyGrowthWeek({
      weekNumber: Number(json.weekNumber),
      lengthCm: Number(json.lengthCm),
      weightG: Number(json.weightG),
      sizeName: String(json.sizeName),
      imagePath: String(json.imagePath)
    })
  }
}
