export interface CourtSpaceResult {
  lengthOk: boolean;
  widthOk: boolean;
  sideRunoffMeters: number;
  backRunoffMeters: number;
  safeForDoubles: boolean;
}

const BWF_COURT_LENGTH = 13.4;
const BWF_DOUBLES_WIDTH = 6.1;

export function validateCourtRoomSpace(roomLengthMeters: number, roomWidthMeters: number): CourtSpaceResult {
  const backRunoffMeters = Math.round(((roomLengthMeters - BWF_COURT_LENGTH) / 2) * 100) / 100;
  const sideRunoffMeters = Math.round(((roomWidthMeters - BWF_DOUBLES_WIDTH) / 2) * 100) / 100;
  const lengthOk = backRunoffMeters >= 1.5;
  const widthOk = sideRunoffMeters >= 1.0;

  return {
    lengthOk,
    widthOk,
    sideRunoffMeters,
    backRunoffMeters,
    safeForDoubles: lengthOk && widthOk,
  };
}
