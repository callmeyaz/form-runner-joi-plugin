import { IFormValidator } from 'form-runner';
import Joi from "joi";
import { IJoiValidationMessage } from './IJoiValidationMessage';

export class JoiValidator<T extends Joi.ObjectSchema>
  implements IFormValidator<IJoiValidationMessage> {

  constructor(private validationSchema: Joi.ObjectSchema) { }

  public validate(data: T): Promise<IJoiValidationMessage[]> {
    var jObject = this.validationSchema;
    const { error, value } = jObject.validate(data, { abortEarly: false });

    if (error && error.details) {
      var valErrors = error.details;

      if (Array.isArray(valErrors) && valErrors.length > 0) {
        const typed: IJoiValidationMessage[] = valErrors.map((item) => {

          console.log('---->', item.message);

          return {
            key: this.fromPath(item.path),
            message: item.message
          } as IJoiValidationMessage;
        });
        return Promise.resolve(typed);
      }
    }
    return Promise.resolve([]);
  }

  private fromPath(pathArray: PropertyKey[]): string {
    var arr = pathArray as string[] | number[];
    return arr.reduce((result, key) => {
      if (/^\d+$/.test(`${key}`)) {
        return result + `[${key}]`;
      } else if (result === '') {
        return key;
      } else {
        return result + `.${key}`;
      }
    }, '') as string;
  }
}


