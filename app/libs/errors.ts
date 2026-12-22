export function transformLaravelErrors(errors: object[], inputField: string) {
  const result: strin[] = [];

  Object.keys(errors).forEach((key) => {
    const regex = new RegExp(`/^${inputField}\.(\d+)\.(\w+)$/`);

    regex.exec(key);

    const match = regex.exec(key);
    if (match) {
      const index = parseInt(match[1], 10);
      const field = match[2];
      const messages = errors[key]; // Keep all messages as an array

      if (!result[index]) {
        result[index] = {};
      }

      result[index][field] = messages;
    }
  });

  return result;
}
