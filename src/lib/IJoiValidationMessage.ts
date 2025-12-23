import { IValidationMessage } from "form-runner";

export interface IJoiValidationMessage 
  extends IValidationMessage, Record<string, unknown> {
}