export enum PartType {
  RAW = "RAW",
  ASSEMBLED = "ASSEMBLED",
}

export abstract class Part {
  constructor(
    public id: string,
    public name: string,
    public type: PartType,
    public quantity: number = 0
  ) {}
}

export class RawPart extends Part {
  constructor(id: string, name: string) {
    super(id, name, PartType.RAW);
  }
}

export class AssembledPart extends Part {
  constructor(
    id: string,
    name: string,
    public parts: { id: string; quantity: number }[]
  ) {
    super(id, name, PartType.ASSEMBLED);
  }
}
