import { ValidationArguments } from 'class-validator';

export const enumErrorMessage =
  (label: string) =>
  (args: ValidationArguments): string => {
    const values = Object.values(args.constraints[0] as Record<string, string>);

    return `Invalid ${label}. Allowed values: ${values.join(', ')}`;
  };
