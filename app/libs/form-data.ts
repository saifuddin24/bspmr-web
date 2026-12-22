export function appendFormData(formData: FormData, data: any, parentKey = "") {
  if (data && typeof data === "object" && !(data instanceof File)) {
    Object.keys(data).forEach((key) => {
      const value = data[key];
      const formKey = parentKey ? `${parentKey}[${key}]` : key;
      appendFormData(formData, value, formKey);
    });
  } else {
    const value =
      String(data).toLowerCase() == "true"
        ? 1
        : String(data).toLowerCase() == "false"
        ? 0
        : data;

    formData.append(parentKey, value ?? "");
  }

  return formData;
}
